import audioConfig from '@/data/audio-config.json';
import type { AudioMood, EraId } from '@/data/works/viet-nam-su-luoc/types';
import { withBasePath } from '@/lib/assetPath';

export interface AudioEngineStatus {
  isReady: boolean;
  isPlaying: boolean;
  isLoading: boolean;
  mood: AudioMood;
  volume: number;
  error: string | null;
}

interface AudioTrackMeta {
  src: string;
  label: string;
  bpm: number;
  description?: string;
}

interface AudioDeck {
  mood: AudioMood;
  src: string;
  source: AudioBufferSourceNode;
  gain: GainNode;
  cleanupTimer: ReturnType<typeof setTimeout> | null;
}

const CURVE_STEPS = 64;
const ERA_SEQUENCE: EraId[] = ['era-1', 'era-2', 'era-3', 'era-4', 'era-5'];

export class AdaptiveAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bufferCache = new Map<string, AudioBuffer>();
  private inFlightDecodes = new Map<string, Promise<AudioBuffer>>();
  private activeDeck: AudioDeck | null = null;
  private outgoingDecks = new Set<AudioDeck>();
  private transitionToken = 0;
  private pageTurnBuffer: AudioBuffer | null = null;

  private hasInitialized = false;
  private isPlaying = false;
  private isLoading = false;
  private currentMood: AudioMood = 'ambient';
  private volume: number = audioConfig.defaultVolume ?? 0.45;
  private error: string | null = null;
  private listeners = new Set<(status: AudioEngineStatus) => void>();

  public subscribe(listener: (status: AudioEngineStatus) => void): () => void {
    this.listeners.add(listener);
    listener(this.getStatus());
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getStatus(): AudioEngineStatus {
    return {
      isReady: this.hasInitialized,
      isPlaying: this.isPlaying,
      isLoading: this.isLoading,
      mood: this.currentMood,
      volume: this.volume,
      error: this.error,
    };
  }

  private getCrossfadeSeconds(): number {
    return audioConfig.crossfadeDurationSec ?? audioConfig.crossfadeSeconds ?? 1.8;
  }

  private getTrackMeta(mood: AudioMood): AudioTrackMeta {
    const tracks = audioConfig.tracks as Record<string, AudioTrackMeta>;
    if (mood === 'ambient') {
      return tracks['ambient'] ?? tracks['era-1'];
    }
    return tracks[mood] ?? tracks['era-1'];
  }

  private emit(): void {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-audio-mood', this.currentMood);
      document.documentElement.setAttribute(
        'data-audio-state',
        this.isPlaying ? 'playing' : 'paused'
      );
    }
    const snap = this.getStatus();
    this.listeners.forEach((cb) => cb(snap));
  }

  private ensureContext(): boolean {
    if (typeof window === 'undefined') {
      return false;
    }
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) {
        this.error = 'Trình duyệt không hỗ trợ Web Audio API.';
        this.emit();
        return false;
      }
      this.ctx = new AudioCtx();
    }
    if (!this.masterGain) {
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    return true;
  }

  private async fetchAndDecode(url: string): Promise<AudioBuffer> {
    if (!this.ctx) {
      throw new Error('AudioContext unavailable');
    }
    const res = await fetch(withBasePath(url));
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const arr = await res.arrayBuffer();
    return this.ctx.decodeAudioData(arr);
  }

  private getOrLoadBuffer(src: string): Promise<AudioBuffer> {
    const cached = this.bufferCache.get(src);
    if (cached) {
      return Promise.resolve(cached);
    }
    const existing = this.inFlightDecodes.get(src);
    if (existing) {
      return existing;
    }
    const promise = this.fetchAndDecode(src)
      .then((buf) => {
        this.bufferCache.set(src, buf);
        this.inFlightDecodes.delete(src);
        return buf;
      })
      .catch((err) => {
        this.inFlightDecodes.delete(src);
        throw err;
      });
    this.inFlightDecodes.set(src, promise);
    return promise;
  }

  private preloadAdjacentEra(mood: AudioMood): void {
    let nextEra: EraId | undefined;
    if (mood === 'ambient') {
      nextEra = 'era-1';
    } else if (ERA_SEQUENCE.includes(mood as EraId)) {
      const idx = ERA_SEQUENCE.indexOf(mood as EraId);
      nextEra = ERA_SEQUENCE[idx + 1];
    }
    if (!nextEra || !this.ctx) return;
    const nextSrc = this.getTrackMeta(nextEra).src;
    if (this.bufferCache.has(nextSrc) || this.inFlightDecodes.has(nextSrc)) return;
    void this.getOrLoadBuffer(nextSrc).catch(() => undefined);
  }

  private scheduleEqualPowerFade(
    param: AudioParam,
    startGain: number,
    direction: 'in' | 'out',
    fadeSeconds: number,
    now: number
  ): void {
    if (typeof param.cancelAndHoldAtTime === 'function') {
      param.cancelAndHoldAtTime(now);
    } else {
      param.cancelScheduledValues(now);
      param.setValueAtTime(startGain, now);
    }

    if (fadeSeconds <= 0.02) {
      param.setValueAtTime(direction === 'in' ? 1.0 : 0.0, now);
      return;
    }

    const curve = new Float32Array(CURVE_STEPS);
    for (let i = 0; i < CURVE_STEPS; i++) {
      const p = i / (CURVE_STEPS - 1);
      const angle = p * (Math.PI / 2);
      curve[i] =
        direction === 'in'
          ? startGain + (1.0 - startGain) * Math.sin(angle)
          : startGain * Math.cos(angle);
    }

    const t0 = now + 0.01;
    try {
      param.setValueCurveAtTime(curve, t0, fadeSeconds);
    } catch {
      param.setValueAtTime(startGain, now);
      param.linearRampToValueAtTime(direction === 'in' ? 1.0 : 0.0001, t0 + fadeSeconds);
    }
  }

  private disposeDeck(deck: AudioDeck): void {
    if (deck.cleanupTimer !== null) {
      clearTimeout(deck.cleanupTimer);
      deck.cleanupTimer = null;
    }
    try {
      deck.source.stop();
    } catch {
      // Source may already be stopped
    }
    try {
      deck.source.disconnect();
    } catch {
      // Ignore disconnect errors
    }
    try {
      deck.gain.disconnect();
    } catch {
      // Ignore disconnect errors
    }
    this.outgoingDecks.delete(deck);
  }

  private async activateMoodDeck(mood: AudioMood, fadeSeconds: number): Promise<void> {
    if (!this.ensureContext() || !this.ctx || !this.masterGain) {
      return;
    }

    const token = ++this.transitionToken;
    const { src } = this.getTrackMeta(mood);

    if (this.activeDeck && this.activeDeck.src === src) {
      this.activeDeck.mood = mood;
      const now = this.ctx.currentTime;
      const currentVal = this.activeDeck.gain.gain.value;
      if (currentVal < 0.99) {
        this.scheduleEqualPowerFade(this.activeDeck.gain.gain, currentVal, 'in', fadeSeconds, now);
      }
      this.preloadAdjacentEra(mood);
      return;
    }

    const needsLoad = !this.bufferCache.has(src);
    if (needsLoad) {
      this.isLoading = true;
      this.error = null;
      this.emit();
    }

    try {
      const buffer = await this.getOrLoadBuffer(src);
      if (token !== this.transitionToken) {
        return;
      }
      this.isLoading = false;

      if (!this.ctx || !this.masterGain || !this.isPlaying) {
        this.emit();
        return;
      }

      const now = this.ctx.currentTime;
      const incomingGain = this.ctx.createGain();
      const outgoing = this.activeDeck;
      const shouldCrossfade = Boolean(outgoing) && fadeSeconds > 0.02;

      incomingGain.gain.setValueAtTime(shouldCrossfade ? 0.0 : 1.0, now);
      incomingGain.connect(this.masterGain);

      const incomingSource = this.ctx.createBufferSource();
      incomingSource.buffer = buffer;
      incomingSource.loop = true;
      incomingSource.connect(incomingGain);
      incomingSource.start(0);

      const incomingDeck: AudioDeck = {
        mood,
        src,
        source: incomingSource,
        gain: incomingGain,
        cleanupTimer: null,
      };

      if (shouldCrossfade && outgoing) {
        const outStart = outgoing.gain.gain.value;
        this.scheduleEqualPowerFade(outgoing.gain.gain, outStart, 'out', fadeSeconds, now);
        this.scheduleEqualPowerFade(incomingGain.gain, 0.0, 'in', fadeSeconds, now);

        this.outgoingDecks.add(outgoing);
        outgoing.cleanupTimer = setTimeout(() => {
          this.disposeDeck(outgoing);
        }, Math.ceil((fadeSeconds + 0.15) * 1000));
      } else if (outgoing) {
        this.disposeDeck(outgoing);
      }

      this.activeDeck = incomingDeck;
      this.hasInitialized = true;
      this.error = null;
      this.emit();
      this.preloadAdjacentEra(mood);
    } catch {
      if (token === this.transitionToken) {
        this.isLoading = false;
        this.error = 'Không thể tải tệp âm thanh lịch sử.';
        this.emit();
      }
    }
  }

  public async startOrResume(): Promise<void> {
    if (!this.ensureContext() || !this.ctx || !this.masterGain) {
      return;
    }

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    this.isPlaying = true;
    this.error = null;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(this.volume, now + 0.35);

    const targetSrc = this.getTrackMeta(this.currentMood).src;
    if (!this.activeDeck || this.activeDeck.src !== targetSrc) {
      const fadeSec = this.activeDeck ? this.getCrossfadeSeconds() : 0;
      this.emit();
      await this.activateMoodDeck(this.currentMood, fadeSec);
      return;
    }

    this.hasInitialized = true;
    this.emit();
  }

  public async pause(): Promise<void> {
    this.transitionToken++;
    this.isPlaying = false;
    this.isLoading = false;

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.25);
      if (this.ctx.state === 'running') {
        setTimeout(() => {
          if (!this.isPlaying && this.ctx && this.ctx.state === 'running') {
            this.ctx.suspend().catch(() => undefined);
          }
        }, 280);
      }
    }
    this.emit();
  }

  public async togglePlayback(): Promise<void> {
    if (this.isPlaying) {
      await this.pause();
    } else {
      await this.startOrResume();
    }
  }

  public setMood(mood: AudioMood): void {
    if (this.currentMood === mood) {
      return;
    }
    this.currentMood = mood;
    this.emit();

    if (this.isPlaying && this.ctx) {
      void this.activateMoodDeck(mood, this.getCrossfadeSeconds());
    }
  }

  public setVolume(nextVol: number): void {
    const clamped = Math.max(0, Math.min(1, nextVol));
    this.volume = clamped;
    if (this.ctx && this.masterGain && this.isPlaying) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(clamped, now);
    }
    this.emit();
  }

  private getOrCreatePageTurnBuffer(ctx: AudioContext): AudioBuffer {
    if (this.pageTurnBuffer && this.pageTurnBuffer.sampleRate === ctx.sampleRate) {
      return this.pageTurnBuffer;
    }

    const durationSec = 0.55;
    const frameCount = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
    const buffer = ctx.createBuffer(2, frameCount, ctx.sampleRate);
    const attackSamples = Math.max(1, Math.floor(ctx.sampleRate * 0.065));
    const holdEndSample = Math.floor(ctx.sampleRate * 0.22);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < frameCount; i++) {
        const white = Math.random() * 2 - 1;
        prev = prev * 0.65 + white * 0.35;

        let env = 1;
        if (i < attackSamples) {
          env = i / attackSamples;
        } else if (i > holdEndSample) {
          const decayProgress = (i - holdEndSample) / Math.max(1, frameCount - holdEndSample);
          env = Math.pow(Math.max(0, 1 - decayProgress), 2);
        }
        data[i] = prev * env * 0.55;
      }
    }

    this.pageTurnBuffer = buffer;
    return buffer;
  }

  public playPageTurn(direction: 'forward' | 'backward' = 'forward'): void {
    if (
      !this.isPlaying ||
      !this.ctx ||
      this.ctx.state !== 'running' ||
      !this.masterGain ||
      this.volume <= 0.01
    ) {
      return;
    }

    try {
      const ctx = this.ctx;
      const now = ctx.currentTime;
      const source = ctx.createBufferSource();
      source.buffer = this.getOrCreatePageTurnBuffer(ctx);

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.setValueAtTime(1.6, now);

      if (direction === 'forward') {
        filter.frequency.setValueAtTime(980, now);
        filter.frequency.linearRampToValueAtTime(2150, now + 0.18);
        filter.frequency.linearRampToValueAtTime(780, now + 0.52);
      } else {
        filter.frequency.setValueAtTime(880, now);
        filter.frequency.linearRampToValueAtTime(1850, now + 0.18);
        filter.frequency.linearRampToValueAtTime(720, now + 0.52);
      }

      const turnGain = ctx.createGain();
      turnGain.gain.setValueAtTime(0.24, now);

      source.connect(filter);
      filter.connect(turnGain);
      turnGain.connect(this.masterGain);

      source.onended = () => {
        try {
          source.disconnect();
          filter.disconnect();
          turnGain.disconnect();
        } catch {
          // Ignore cleanup errors
        }
      };

      source.start(now);
    } catch {
      // Ignore Web Audio scheduling errors
    }
  }

  public dispose(): void {
    this.transitionToken++;
    if (this.activeDeck) {
      this.disposeDeck(this.activeDeck);
      this.activeDeck = null;
    }
    Array.from(this.outgoingDecks).forEach((deck) => this.disposeDeck(deck));
    this.bufferCache.clear();
    this.inFlightDecodes.clear();
    this.pageTurnBuffer = null;

    if (this.ctx) {
      this.ctx.close().catch(() => undefined);
      this.ctx = null;
    }
    this.masterGain = null;
    this.hasInitialized = false;
    this.isPlaying = false;
    this.isLoading = false;
    this.listeners.clear();
  }
}
