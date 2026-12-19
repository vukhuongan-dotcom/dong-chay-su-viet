import audioConfig from '@/data/audio-config.json';
import type { AudioMood } from '@/data/works/viet-nam-su-luoc/types';
import { withBasePath } from '@/lib/assetPath';

export const AUDIO_PREFS_STORAGE_KEY = 'dcsv_audio_prefs_v1';
const MAX_BUFFER_CACHE_ENTRIES = 2;

export interface AudioEngineStatus {
  isReady: boolean;
  isPlaying: boolean;
  isLoading: boolean;
  mood: AudioMood;
  volume: number;
  error: string | null;
  sfxEnabled?: boolean;
}

interface AudioPrefs {
  volume?: number;
  sfxEnabled?: boolean;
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

export class AdaptiveAudioEngine {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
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
  private sfxEnabled = true;
  private error: string | null = null;
  private listeners = new Set<(status: AudioEngineStatus) => void>();

  private pausedByVisibility = false;
  private wasPlayingBeforeInterrupt = false;
  private suspendTimer: ReturnType<typeof setTimeout> | null = null;
  private lifecycleBound = false;

  constructor() {
    this.loadPrefs();
    this.bindLifecycleListeners();
  }

  private loadPrefs(): void {
    if (typeof window === 'undefined') return;
    try {
      const raw = window.localStorage.getItem(AUDIO_PREFS_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as AudioPrefs;
      if (typeof parsed.volume === 'number' && Number.isFinite(parsed.volume)) {
        this.volume = Math.max(0, Math.min(1, parsed.volume));
      }
      if (typeof parsed.sfxEnabled === 'boolean') {
        this.sfxEnabled = parsed.sfxEnabled;
      }
    } catch {
      // Ignore storage read errors
    }
  }

  private savePrefs(): void {
    if (typeof window === 'undefined') return;
    try {
      const payload: AudioPrefs = {
        volume: Math.round(this.volume * 100) / 100,
        sfxEnabled: this.sfxEnabled,
      };
      window.localStorage.setItem(AUDIO_PREFS_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage write errors
    }
  }

  private handleVisibilityChange = (): void => {
    if (typeof document === 'undefined' || !this.ctx || !this.musicGain) return;
    if (document.hidden) {
      if (this.isPlaying) {
        this.pausedByVisibility = true;
        this.clearSuspendTimer();
        const now = this.ctx.currentTime;
        this.musicGain.gain.cancelScheduledValues(now);
        this.musicGain.gain.setValueAtTime(this.musicGain.gain.value, now);
        this.musicGain.gain.linearRampToValueAtTime(0.0001, now + 0.18);
        this.suspendTimer = setTimeout(() => {
          this.suspendTimer = null;
          if (document.hidden && this.ctx && this.ctx.state === 'running') {
            this.ctx.suspend().catch(() => undefined);
          }
        }, 200);
      }
    } else if (this.pausedByVisibility) {
      this.pausedByVisibility = false;
      if (this.isPlaying) {
        this.clearSuspendTimer();
        this.ctx
          .resume()
          .then(() => {
            if (!this.ctx || !this.musicGain || !this.isPlaying || document.hidden) return;
            const now = this.ctx.currentTime;
            this.musicGain.gain.cancelScheduledValues(now);
            this.musicGain.gain.setValueAtTime(Math.max(0.0001, this.musicGain.gain.value), now);
            this.musicGain.gain.linearRampToValueAtTime(this.volume, now + 0.28);
            this.syncMediaSession();
          })
          .catch(() => {
            this.isPlaying = false;
            this.emit();
          });
      }
    }
  };

  private handlePageHide = (): void => {
    if (!this.ctx || !this.musicGain) return;
    if (this.isPlaying) {
      this.pausedByVisibility = true;
      const now = this.ctx.currentTime;
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.setValueAtTime(0.0001, now);
      if (this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => undefined);
      }
    }
  };

  private bindLifecycleListeners(): void {
    if (this.lifecycleBound || typeof document === 'undefined' || typeof window === 'undefined') {
      return;
    }
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
    window.addEventListener('pagehide', this.handlePageHide);
    this.lifecycleBound = true;
  }

  private unbindLifecycleListeners(): void {
    if (!this.lifecycleBound || typeof document === 'undefined' || typeof window === 'undefined') {
      return;
    }
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    window.removeEventListener('pagehide', this.handlePageHide);
    this.lifecycleBound = false;
  }

  private clearSuspendTimer(): void {
    if (this.suspendTimer !== null) {
      clearTimeout(this.suspendTimer);
      this.suspendTimer = null;
    }
  }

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
      sfxEnabled: this.sfxEnabled,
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

  private syncMediaSession(): void {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      const meta = this.getTrackMeta(this.currentMood);
      if (typeof MediaMetadata !== 'undefined') {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: meta.label,
          artist: 'Dòng Chảy Sử Việt',
          album: 'Việt Nam Sử Lược — Nhạc nền thích ứng',
        });
      }
      navigator.mediaSession.playbackState = this.isPlaying ? 'playing' : 'paused';
      navigator.mediaSession.setActionHandler('play', () => {
        void this.startOrResume();
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        void this.pause();
      });
    } catch {
      // Ignore unsupported Media Session handlers
    }
  }

  private clearMediaSession(): void {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.playbackState = 'none';
      navigator.mediaSession.setActionHandler('play', null);
      navigator.mediaSession.setActionHandler('pause', null);
    } catch {
      // Ignore cleanup errors
    }
  }

  private emit(): void {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-audio-mood', this.currentMood);
      document.documentElement.setAttribute(
        'data-audio-state',
        this.isLoading ? 'loading' : this.isPlaying ? 'playing' : 'paused'
      );
    }
    if (this.hasInitialized || this.isPlaying) {
      this.syncMediaSession();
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
        this.isPlaying = false;
        this.isLoading = false;
        this.emit();
        return false;
      }
      const ctx = new AudioCtx();
      ctx.onstatechange = () => {
        if (!this.ctx || this.ctx !== ctx) return;
        const state = ctx.state as string;
        if (state === 'interrupted') {
          if (this.isPlaying) {
            this.wasPlayingBeforeInterrupt = true;
            this.isPlaying = false;
            this.emit();
          }
        } else if (state === 'running' && this.wasPlayingBeforeInterrupt) {
          this.wasPlayingBeforeInterrupt = false;
          this.isPlaying = true;
          if (this.musicGain) {
            const now = ctx.currentTime;
            this.musicGain.gain.cancelScheduledValues(now);
            this.musicGain.gain.setValueAtTime(this.volume, now);
          }
          this.emit();
        }
      };
      this.ctx = ctx;
    }
    if (!this.musicGain) {
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.setValueAtTime(this.isPlaying ? this.volume : 0.0001, this.ctx.currentTime);
      this.musicGain.connect(this.ctx.destination);
    }
    if (!this.sfxGain) {
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.sfxGain.connect(this.ctx.destination);
    }
    return true;
  }

  private touchCache(src: string, buf: AudioBuffer): void {
    if (this.bufferCache.has(src)) {
      this.bufferCache.delete(src);
    }
    this.bufferCache.set(src, buf);
    this.evictCacheIfNeeded();
  }

  private evictCacheIfNeeded(): void {
    if (this.bufferCache.size <= MAX_BUFFER_CACHE_ENTRIES) return;
    const protectedSrcs = new Set<string>();
    if (this.activeDeck) protectedSrcs.add(this.activeDeck.src);
    this.outgoingDecks.forEach((d) => protectedSrcs.add(d.src));

    for (const key of Array.from(this.bufferCache.keys())) {
      if (this.bufferCache.size <= MAX_BUFFER_CACHE_ENTRIES) break;
      if (protectedSrcs.has(key)) continue;
      this.bufferCache.delete(key);
    }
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
      this.touchCache(src, cached);
      return Promise.resolve(cached);
    }
    const existing = this.inFlightDecodes.get(src);
    if (existing) {
      return existing;
    }
    const promise = this.fetchAndDecode(src)
      .then((buf) => {
        this.touchCache(src, buf);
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
    this.evictCacheIfNeeded();
  }

  private async activateMoodDeck(mood: AudioMood, fadeSeconds: number): Promise<void> {
    if (!this.ensureContext() || !this.ctx || !this.musicGain) {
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
      this.emit();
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

      if (!this.ctx || !this.musicGain || !this.isPlaying) {
        this.emit();
        return;
      }

      const now = this.ctx.currentTime;
      const incomingGain = this.ctx.createGain();
      const outgoing = this.activeDeck;
      const shouldCrossfade = Boolean(outgoing) && fadeSeconds > 0.02;

      incomingGain.gain.setValueAtTime(shouldCrossfade ? 0.0 : 1.0, now);
      incomingGain.connect(this.musicGain);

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
      this.evictCacheIfNeeded();
      this.emit();
    } catch {
      if (token === this.transitionToken) {
        this.isPlaying = false;
        this.isLoading = false;
        this.error = 'Không thể tải tệp âm thanh lịch sử.';
        this.emit();
      }
    }
  }

  public async startOrResume(): Promise<void> {
    if (!this.ensureContext() || !this.ctx || !this.musicGain) {
      return;
    }

    this.clearSuspendTimer();
    this.pausedByVisibility = false;
    this.wasPlayingBeforeInterrupt = false;

    if (this.ctx.state !== 'running') {
      try {
        await this.ctx.resume();
      } catch {
        this.isPlaying = false;
        this.isLoading = false;
        this.error = 'Trình duyệt chặn phát âm thanh, hãy nhấn lại.';
        this.emit();
        return;
      }
    }

    this.isPlaying = true;
    this.error = null;

    const now = this.ctx.currentTime;
    this.musicGain.gain.cancelScheduledValues(now);
    this.musicGain.gain.setValueAtTime(this.musicGain.gain.value, now);
    this.musicGain.gain.linearRampToValueAtTime(this.volume, now + 0.35);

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
    this.pausedByVisibility = false;
    this.wasPlayingBeforeInterrupt = false;
    this.clearSuspendTimer();

    if (this.ctx && this.musicGain) {
      const now = this.ctx.currentTime;
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.setValueAtTime(this.musicGain.gain.value, now);
      this.musicGain.gain.linearRampToValueAtTime(0.0001, now + 0.25);
      if (this.ctx.state === 'running') {
        this.suspendTimer = setTimeout(() => {
          this.suspendTimer = null;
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
    this.savePrefs();
    if (this.ctx) {
      const now = this.ctx.currentTime;
      if (this.musicGain && this.isPlaying) {
        this.musicGain.gain.cancelScheduledValues(now);
        this.musicGain.gain.setValueAtTime(clamped, now);
      }
      if (this.sfxGain) {
        this.sfxGain.gain.cancelScheduledValues(now);
        this.sfxGain.gain.setValueAtTime(clamped, now);
      }
    }
    this.emit();
  }

  public setSfxEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
    this.savePrefs();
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
    if (!this.sfxEnabled || this.volume <= 0.01) {
      return;
    }

    // Only play if AudioContext has already been unlocked by a prior user gesture
    if (!this.ctx || !this.sfxGain) {
      return;
    }

    const ctx = this.ctx;
    const sfxGain = this.sfxGain;
    const triggerTurn = () => {
      try {
        if (ctx.state !== 'running') return;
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
        turnGain.connect(sfxGain);

        source.onended = () => {
          try {
            source.disconnect();
            filter.disconnect();
            turnGain.disconnect();
          } catch {
            // Ignore cleanup errors
          }
          // If background music is paused, suspend context again after SFX ends
          if (!this.isPlaying && this.ctx === ctx && ctx.state === 'running') {
            ctx.suspend().catch(() => undefined);
          }
        };

        source.start(now);
      } catch {
        // Ignore Web Audio scheduling errors
      }
    };

    if (ctx.state === 'running') {
      triggerTurn();
    } else if (this.hasInitialized) {
      // Keep musicGain muted while briefly waking context for page-turn SFX
      if (!this.isPlaying && this.musicGain) {
        this.musicGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      }
      ctx
        .resume()
        .then(triggerTurn)
        .catch(() => undefined);
    }
  }

  public dispose(): void {
    this.transitionToken++;
    this.clearSuspendTimer();
    this.unbindLifecycleListeners();
    this.clearMediaSession();

    if (this.activeDeck) {
      this.disposeDeck(this.activeDeck);
      this.activeDeck = null;
    }
    Array.from(this.outgoingDecks).forEach((deck) => this.disposeDeck(deck));
    this.bufferCache.clear();
    this.inFlightDecodes.clear();
    this.pageTurnBuffer = null;

    if (this.ctx) {
      this.ctx.onstatechange = null;
      this.ctx.close().catch(() => undefined);
      this.ctx = null;
    }
    this.musicGain = null;
    this.sfxGain = null;
    this.hasInitialized = false;
    this.isPlaying = false;
    this.isLoading = false;
    this.pausedByVisibility = false;
    this.wasPlayingBeforeInterrupt = false;
    this.listeners.clear();
  }
}
