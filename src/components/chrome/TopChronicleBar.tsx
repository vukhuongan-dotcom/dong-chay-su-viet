'use client';

import { useState } from 'react';
import {
  BookOpen,
  List,
  Moon,
  Music,
  Pause,
  Play,
  Sun,
  Swords,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import audioConfig from '@/data/audio-config.json';
import type { StoryScene } from '@/data/works/viet-nam-su-luoc/types';
import type { AudioEngineStatus } from '@/lib/audio/AdaptiveAudioEngine';

interface TopChronicleBarProps {
  scenes: StoryScene[];
  activeScene: StoryScene;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  audioStatus: AudioEngineStatus;
  onToggleAudio: () => void;
  onVolumeChange: (val: number) => void;
  onSelectScene: (sceneId: string) => void;
  onTocOpenChange?: (open: boolean) => void;
}

export function TopChronicleBar({
  scenes,
  activeScene,
  theme,
  onToggleTheme,
  audioStatus,
  onToggleAudio,
  onVolumeChange,
  onSelectScene,
  onTocOpenChange,
}: TopChronicleBarProps) {
  const [tocOpen, setTocOpen] = useState(false);

  const updateTocOpen = (next: boolean) => {
    setTocOpen(next);
    onTocOpenChange?.(next);
  };

  const trackInfo =
    audioStatus.mood === 'battle' ? audioConfig.tracks.battle : audioConfig.tracks.ambient;

  return (
    <>
      <header
        className="sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-panel-solid)]"
        aria-label="Thanh điều hướng triển lãm lịch sử"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <a
              href="#scene-01"
              onClick={(e) => {
                e.preventDefault();
                onSelectScene('scene-01');
              }}
              className="flex min-h-[44px] items-center gap-2 rounded-[4px] px-2 text-left font-[family-name:var(--font-display)] text-base font-semibold text-[var(--ink-primary)] sm:text-lg"
            >
              <BookOpen
                className="h-5 w-5 shrink-0 text-[var(--accent-cinnabar)]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span className="truncate">Dòng Chảy Sử Việt</span>
            </a>

            <div className="hidden items-center gap-2 border-l border-[var(--border-subtle)] pl-3 text-xs text-[var(--ink-secondary)] md:flex">
              <span className="font-medium text-[var(--accent-bronze)]">
                {activeScene.eraLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums font-medium text-[var(--ink-primary)]">
                {activeScene.yearLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                Cảnh {String(activeScene.index).padStart(2, '0')}/{scenes.length}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onToggleAudio}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cinnabar)] sm:px-3"
              aria-label={
                audioStatus.isPlaying
                  ? `Tạm dừng nhạc nền: ${trackInfo.label}`
                  : `Bật nhạc nền: ${trackInfo.label}`
              }
              data-testid="audio-toggle-btn"
            >
              {audioStatus.mood === 'battle' ? (
                <Swords
                  className="h-4 w-4 shrink-0 text-[var(--accent-cinnabar)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              ) : (
                <Music
                  className="h-4 w-4 shrink-0 text-[var(--accent-bronze)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              )}
              <span className="hidden max-w-[140px] truncate lg:inline">{trackInfo.label}</span>
              {audioStatus.isPlaying ? (
                <Pause className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>

            <div className="hidden items-center gap-1.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 min-h-[44px] xl:flex">
              {audioStatus.volume === 0 ? (
                <VolumeX className="h-4 w-4 text-[var(--ink-secondary)]" strokeWidth={1.5} />
              ) : (
                <Volume2 className="h-4 w-4 text-[var(--ink-secondary)]" strokeWidth={1.5} />
              )}
              <label htmlFor="dcsv-volume-slider" className="sr-only">
                Âm lượng nhạc nền
              </label>
              <input
                id="dcsv-volume-slider"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={audioStatus.volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                className="h-1.5 w-20 cursor-pointer accent-[var(--accent-cinnabar)]"
              />
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cinnabar)]"
              aria-label={theme === 'dark' ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
              data-testid="theme-toggle-btn"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-[var(--accent-bronze)]" strokeWidth={1.5} />
              ) : (
                <Moon className="h-4 w-4 text-[var(--ink-primary)]" strokeWidth={1.5} />
              )}
            </button>

            <button
              type="button"
              onClick={() => updateTocOpen(true)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cinnabar)] sm:px-3"
              aria-label="Mở mục lục 10 phân cảnh"
              data-testid="toc-open-btn"
            >
              <List className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span className="hidden sm:inline">Mục lục</span>
            </button>
          </div>
        </div>

        <div className="h-[2px] w-full bg-[var(--border-subtle)]">
          <div
            className="h-full bg-[var(--accent-cinnabar)] transition-transform duration-300 origin-left"
            style={{
              transform: `scaleX(${activeScene.index / scenes.length})`,
            }}
          />
        </div>
      </header>

      {tocOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45"
          role="dialog"
          aria-modal="true"
          aria-label="Mục lục 10 phân cảnh Prototype"
        >
          <div className="flex h-full w-full max-w-md flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-4">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink-primary)]">
                  Hành Trình 10 Phân Cảnh
                </h2>
                <p className="text-xs text-[var(--ink-secondary)]">
                  Thời đại I &amp; Thời đại III — Nguyên tác Trần Trọng Kim
                </p>
              </div>
              <button
                type="button"
                onClick={() => updateTocOpen(false)}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
                aria-label="Đóng mục lục"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-4" data-allow-inner-scroll="true">
              <ul className="space-y-2">
                {scenes.map((scene) => {
                  const isCurrent = scene.id === activeScene.id;
                  return (
                    <li key={scene.id}>
                      <button
                        type="button"
                        onClick={() => {
                          updateTocOpen(false);
                          onSelectScene(scene.id);
                        }}
                        className={`flex min-h-[52px] w-full items-start justify-between gap-3 rounded-[4px] border px-3.5 py-2.5 text-left transition-colors ${
                          isCurrent
                            ? 'border-[var(--accent-cinnabar)] bg-[var(--bg-surface)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--accent-bronze)]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs text-[var(--ink-secondary)]">
                            <span className="tabular-nums font-semibold text-[var(--accent-cinnabar)]">
                              {String(scene.index).padStart(2, '0')}
                            </span>
                            <span className="tabular-nums">{scene.yearLabel}</span>
                          </div>
                          <div className="mt-0.5 text-sm font-medium text-[var(--ink-primary)]">
                            {scene.title}
                          </div>
                        </div>
                        <span className="shrink-0 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-1 text-[11px] font-medium text-[var(--ink-secondary)]">
                          {scene.audioMood === 'battle' ? 'Trống trận' : 'Thanh bình'}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
