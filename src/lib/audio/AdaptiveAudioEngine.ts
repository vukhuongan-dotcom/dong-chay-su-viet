import audioConfig from '@/data/audio-config.json';
import type { AudioMood } from '@/data/works/viet-nam-su-luoc/types';

export interface AudioEngineStatus {
  isReady: boolean;
  isPlaying: boolean;
  isLoading: boolean;
  mood: AudioMood;
  volume: number;
  error: string | null;
}

export class AdaptiveAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private gains: Record<AudioMood, GainNode | null> = {
    ambient: null,
    battle: null,
  };
  private buffers: Record<AudioMood, AudioBuffer | null> = {
    ambient: null,
    battle: null,
  };
  private sourcesStarted = false;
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
      isReady: this.sourcesStarted,
      isPlaying: this.isPlaying,
      isLoading: this.isLoading,
      mood: this.currentMood,
      volume: this.volume,
      error: this.error,
    };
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

  private async ensureInitialized(): Promise<void> {
    if (this.sourcesStarted || typeof window === 'undefined') {
      return;
    }
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      this.error = 'Trình duyệt không hỗ trợ Web Audio API.';
      this.emit();
      return;
    }

    this.isLoading = true;
    this.error = null;
    this.emit();

    try {
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }

      if (!this.masterGain) {
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }

      const [ambientBuf, battleBuf] = await Promise.all([
        this.fetchAndDecode(audioConfig.tracks.ambient.src),
        this.fetchAndDecode(audioConfig.tracks.battle.src),
      ]);

      this.buffers.ambient = ambientBuf;
      this.buffers.battle = battleBuf;

      (['ambient', 'battle'] as AudioMood[]).forEach((mood) => {
        if (!this.ctx || !this.masterGain || !this.buffers[mood]) return;
        const gainNode = this.ctx.createGain();
        const initialGain = mood === this.currentMood ? 1 : 0;
        gainNode.gain.setValueAtTime(initialGain, this.ctx.currentTime);
        gainNode.connect(this.masterGain);

        const src = this.ctx.createBufferSource();
        src.buffer = this.buffers[mood];
        src.loop = true;
        src.connect(gainNode);
        src.start(0);

        this.gains[mood] = gainNode;
      });

      this.sourcesStarted = true;
    } catch {
      this.error = 'Không thể tải tệp âm thanh lịch sử.';
    } finally {
      this.isLoading = false;
      this.emit();
    }
  }

  private async fetchAndDecode(url: string): Promise<AudioBuffer> {
    if (!this.ctx) {
      throw new Error('AudioContext unavailable');
    }
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const arr = await res.arrayBuffer();
    return this.ctx.decodeAudioData(arr);
  }

  public async startOrResume(): Promise<void> {
    await this.ensureInitialized();
    if (this.ctx && this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    if (this.sourcesStarted && this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(this.volume, now + 0.35);
      this.isPlaying = true;
      this.applyMoodGains(0.5);
    }
    this.emit();
  }

  public async pause(): Promise<void> {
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
    this.isPlaying = false;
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
    this.applyMoodGains(audioConfig.crossfadeSeconds ?? 1.8);
    this.emit();
  }

  private applyMoodGains(fadeSeconds: number): void {
    if (!this.ctx || !this.sourcesStarted) return;
    const now = this.ctx.currentTime;
    const ambientGain = this.gains.ambient;
    const battleGain = this.gains.battle;
    if (!ambientGain || !battleGain) return;

    const targetAmbient = this.currentMood === 'ambient' ? 1.0 : 0.0001;
    const targetBattle = this.currentMood === 'battle' ? 1.0 : 0.0001;

    ambientGain.gain.cancelScheduledValues(now);
    ambientGain.gain.setValueAtTime(ambientGain.gain.value, now);
    ambientGain.gain.linearRampToValueAtTime(targetAmbient, now + fadeSeconds);

    battleGain.gain.cancelScheduledValues(now);
    battleGain.gain.setValueAtTime(battleGain.gain.value, now);
    battleGain.gain.linearRampToValueAtTime(targetBattle, now + fadeSeconds);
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

  public dispose(): void {
    if (this.ctx) {
      this.ctx.close().catch(() => undefined);
      this.ctx = null;
    }
    this.sourcesStarted = false;
    this.isPlaying = false;
    this.listeners.clear();
  }
}
