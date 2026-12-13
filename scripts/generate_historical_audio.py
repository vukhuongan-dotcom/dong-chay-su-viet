#!/usr/bin/env python3
"""
Generate 5 musically distinct, seamless-looping stereo 16-bit PCM WAV soundtracks
for Dong Chay Su Viet v1.0.0 (preserving existing ambient-history.wav & battle-heroic.wav
unless --all is explicitly passed):

  1. public/audio/era-1-thuong-co.wav   -- Am Vang Trong Dong Van Lang (62 BPM, 23.23s)
  2. public/audio/era-2-bac-thuoc.wav   -- Lua Ngam Giao Chau (54 BPM, 17.78s)
  3. public/audio/era-3-tu-chu.wav      -- Hao Khi Dai Viet (72 BPM, 20.00s)
  4. public/audio/era-4-phan-tranh.wav  -- Song Nuoc Mo Coi (78 BPM, 18.46s)
  5. public/audio/era-5-can-kim.wav     -- Tram Tu Co Do & Chi Tu Cuong (58 BPM, 20.69s)

Run:
  /Users/khuonganvu/.ag-venv/bin/python3 scripts/generate_historical_audio.py
"""

from __future__ import annotations

import argparse
import math
import pathlib
import wave
import numpy as np
from scipy.signal import butter, lfilter

SR = 22050
LOOP_CROSSFADE_SEC = 2.0


def lowpass(sig: np.ndarray, cutoff_hz: float, order: int = 2) -> np.ndarray:
    nyq = 0.5 * SR
    b, a = butter(order, min(0.95, max(20.0, cutoff_hz) / nyq), btype="low")
    return lfilter(b, a, sig)


def bandpass(sig: np.ndarray, low_hz: float, high_hz: float, order: int = 2) -> np.ndarray:
    nyq = 0.5 * SR
    lo = min(0.9, max(20.0, low_hz) / nyq)
    hi = min(0.95, max(lo + 0.02, high_hz / nyq))
    b, a = butter(order, [lo, hi], btype="band")
    return lfilter(b, a, sig)


def karplus_strong(
    freq: float,
    dur_sec: float,
    decay: float = 0.996,
    brightness: float = 0.45,
    pluck_cutoff: float = 2800.0,
) -> np.ndarray:
    n_samples = int(dur_sec * SR)
    period = max(2, int(round(SR / freq)))
    rng = np.random.default_rng(seed=int(freq * 100) % 10000)
    buf = rng.uniform(-1.0, 1.0, period)
    buf = lowpass(buf, pluck_cutoff, order=1)
    out = np.zeros(n_samples, dtype=np.float64)
    prev = 0.0
    for i in range(n_samples):
        idx = i % period
        val = buf[idx]
        out[i] = val
        nxt = brightness * val + (1.0 - brightness) * prev
        buf[idx] = decay * nxt
        prev = val
    env = np.minimum(1.0, np.arange(n_samples) / (0.008 * SR))
    fade_out = np.minimum(1.0, (n_samples - np.arange(n_samples)) / (0.08 * SR))
    return out * env * fade_out


def dan_bau(
    freq_start: float,
    freq_end: float,
    dur_sec: float,
    amp: float = 0.34,
    vib_hz: float = 4.8,
    vib_depth: float = 0.012,
) -> np.ndarray:
    """Vietnamese monochord synthesis with expressive pitch bend & harmonic warmth."""
    n = int(dur_sec * SR)
    t = np.arange(n) / SR
    bend = 0.5 * (1.0 - np.cos(np.pi * np.minimum(1.0, t / max(0.25, dur_sec * 0.45))))
    base_f = freq_start + (freq_end - freq_start) * bend
    vib = 1.0 + vib_depth * np.sin(2.0 * np.pi * vib_hz * t) * np.minimum(1.0, t / 0.35)
    phase = 2.0 * np.pi * np.cumsum(base_f * vib) / SR
    sig = (
        0.62 * np.sin(phase)
        + 0.25 * np.sin(2.0 * phase) * np.exp(-0.5 * t)
        + 0.09 * np.sin(3.0 * phase) * np.exp(-0.9 * t)
        + 0.04 * np.sin(4.0 * phase) * np.exp(-1.4 * t)
    )
    att = np.minimum(1.0, t / 0.045)
    rel = np.minimum(1.0, (dur_sec - t) / 0.32)
    decay = np.exp(-0.65 * t)
    return amp * sig * att * rel * decay


def co_cam_tone(freq: float, dur_sec: float, amp: float = 0.32, slide_semitones: float = -1.5) -> np.ndarray:
    """Reflective Hue guqin/co cam plucked tone with subtle opening slide."""
    n = int(dur_sec * SR)
    t = np.arange(n) / SR
    slide_env = np.exp(-11.0 * t)
    f_t = freq * (2.0 ** ((slide_semitones * slide_env) / 12.0))
    phase = 2.0 * np.pi * np.cumsum(f_t) / SR
    sig = (
        0.65 * np.sin(phase)
        + 0.22 * np.sin(2.0 * phase) * np.exp(-1.2 * t)
        + 0.09 * np.sin(3.0 * phase) * np.exp(-2.1 * t)
        + 0.04 * np.sin(4.0 * phase) * np.exp(-3.0 * t)
    )
    att = np.minimum(1.0, t / 0.014)
    rel = np.minimum(1.0, (dur_sec - t) / 0.25)
    body = np.exp(-0.85 * t)
    return amp * sig * att * rel * body


def bamboo_flute(freq: float, dur_sec: float, amp: float = 0.18, vib_hz: float = 5.2) -> np.ndarray:
    n = int(dur_sec * SR)
    t = np.arange(n) / SR
    vib = 1.0 + 0.0055 * np.sin(2.0 * np.pi * vib_hz * t) * np.minimum(1.0, t / 0.4)
    phase = 2.0 * np.pi * np.cumsum(freq * vib) / SR
    tone = (
        0.78 * np.sin(phase)
        + 0.16 * np.sin(2.0 * phase)
        + 0.06 * np.sin(3.0 * phase)
    )
    rng = np.random.default_rng(seed=int(freq * 37) % 10000)
    breath = lowpass(rng.normal(0.0, 0.032, n), 1800.0)
    att = np.minimum(1.0, t / 0.25)
    rel = np.minimum(1.0, (dur_sec - t) / 0.35)
    return amp * (tone + breath) * att * rel


def bronze_drum(freq: float = 73.42, dur_sec: float = 2.2, amp: float = 0.62) -> np.ndarray:
    """Dong Son bronze drum: warm low fundamental + bronze metallic partials + soft mallet strike."""
    n = int(dur_sec * SR)
    t = np.arange(n) / SR
    pitch_drop = freq * (1.0 + 0.18 * np.exp(-22.0 * t))
    phase = 2.0 * np.pi * np.cumsum(pitch_drop) / SR
    partials = [
        (1.0, 0.72, 1.45),
        (1.58, 0.26, 2.3),
        (2.14, 0.15, 3.1),
        (2.92, 0.08, 4.4),
    ]
    sig = partials[0][1] * np.sin(phase) * np.exp(-partials[0][2] * t)
    for ratio, weight, damp in partials[1:]:
        sig += weight * np.sin(2.0 * np.pi * freq * ratio * t) * np.exp(-damp * t)
    rng = np.random.default_rng(seed=int(freq * 29) % 10000)
    mallet = lowpass(rng.normal(0.0, 0.28, n), 650.0) * np.exp(-36.0 * t)
    att = np.minimum(1.0, t / 0.012)
    return amp * (sig + mallet) * att


def bronze_bell(freq: float, dur_sec: float, amp: float = 0.14) -> np.ndarray:
    n = int(dur_sec * SR)
    t = np.arange(n) / SR
    partials = [(1.0, 1.0, 0.55), (2.0, 0.45, 0.85), (2.76, 0.28, 1.3), (4.07, 0.14, 1.9)]
    sig = np.zeros(n, dtype=np.float64)
    for ratio, weight, damp in partials:
        sig += weight * np.sin(2.0 * np.pi * freq * ratio * t) * np.exp(-damp * t)
    att = np.minimum(1.0, t / 0.015)
    return amp * sig * att


def war_drum(dur_sec: float = 0.75, base_hz: float = 68.0, punch: float = 2.4, amp: float = 0.75) -> np.ndarray:
    n = int(dur_sec * SR)
    t = np.arange(n) / SR
    freq_env = base_hz * (1.0 + punch * np.exp(-32.0 * t))
    phase = 2.0 * np.pi * np.cumsum(freq_env) / SR
    body = np.sin(phase) * np.exp(-5.8 * t)
    sub = 0.45 * np.sin(2.0 * np.pi * (base_hz * 0.75) * t) * np.exp(-4.2 * t)
    rng = np.random.default_rng(seed=int(base_hz * 19))
    skin_slap = lowpass(rng.normal(0.0, 0.4, n), 900.0) * np.exp(-45.0 * t)
    att = np.minimum(1.0, t / 0.004)
    return amp * (body + sub + skin_slap) * att


def heartbeat_drum(base_hz: float = 54.0, amp: float = 0.48) -> np.ndarray:
    """Deep muffled subterranean pulse."""
    n = int(0.55 * SR)
    t = np.arange(n) / SR
    freq_env = base_hz * (1.0 + 0.8 * np.exp(-26.0 * t))
    phase = 2.0 * np.pi * np.cumsum(freq_env) / SR
    sig = (np.sin(phase) + 0.35 * np.sin(0.5 * phase)) * np.exp(-6.5 * t)
    att = np.minimum(1.0, t / 0.012)
    return amp * sig * att


def wood_clack(amp: float = 0.25) -> np.ndarray:
    n = int(0.12 * SR)
    t = np.arange(n) / SR
    sig = (np.sin(2 * np.pi * 880 * t) + 0.6 * np.sin(2 * np.pi * 1340 * t)) * np.exp(-42.0 * t)
    return amp * sig * np.minimum(1.0, t / 0.002)


def warm_drone(freqs: list[float], dur_sec: float, amp: float = 0.08) -> np.ndarray:
    n = int(dur_sec * SR)
    t = np.arange(n) / SR
    sig = np.zeros(n, dtype=np.float64)
    for idx, f in enumerate(freqs):
        w = 1.0 / (idx + 1)
        sig += w * (0.85 * np.sin(2.0 * np.pi * f * t) + 0.15 * np.sin(4.0 * np.pi * f * t))
    att = np.minimum(1.0, t / 1.0)
    rel = np.minimum(1.0, (dur_sec - t) / 1.0)
    return amp * sig * att * rel


def river_breeze(dur_sec: float, wave_hz: float = 0.22, amp: float = 0.065) -> np.ndarray:
    n = int(dur_sec * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(seed=404)
    noise = bandpass(rng.normal(0.0, 1.0, n), 240.0, 1150.0, order=2)
    swell = 0.55 + 0.45 * np.sin(2.0 * np.pi * wave_hz * t - math.pi / 2)
    att = np.minimum(1.0, t / 0.8)
    rel = np.minimum(1.0, (dur_sec - t) / 0.8)
    return amp * noise * swell * att * rel


def add_stereo(buf: np.ndarray, start_sec: float, mono: np.ndarray, pan: float = 0.0) -> None:
    """pan in [-1, 1]"""
    idx = int(round(start_sec * SR))
    if idx < 0 or idx >= buf.shape[0]:
        return
    end = min(buf.shape[0], idx + mono.shape[0])
    seg = mono[: end - idx]
    left_g = math.cos((pan + 1.0) * math.pi / 4.0)
    right_g = math.sin((pan + 1.0) * math.pi / 4.0)
    buf[idx:end, 0] += seg * left_g
    buf[idx:end, 1] += seg * right_g


def simple_stereo_reverb(stereo: np.ndarray, wet: float = 0.24) -> np.ndarray:
    out = stereo.copy()
    delays_ms = [(31, 0.32), (53, 0.24), (79, 0.18), (113, 0.13)]
    for ms, g in delays_ms:
        d = int(ms * SR / 1000)
        if d < stereo.shape[0]:
            out[d:, 0] += g * stereo[:-d, 1] * wet
            out[d:, 1] += g * stereo[:-d, 0] * wet
    return out


def make_seamless_loop(stereo: np.ndarray, loop_sec: float) -> np.ndarray:
    target_n = int(round(loop_sec * SR))
    xf_n = int(round(LOOP_CROSSFADE_SEC * SR))
    if stereo.shape[0] < target_n + xf_n:
        padded = np.zeros((target_n + xf_n, 2), dtype=np.float64)
        padded[: stereo.shape[0]] = stereo
        stereo = padded
    core = stereo[:target_n].copy()
    tail = stereo[target_n : target_n + xf_n]
    fade_in = np.linspace(0.0, 1.0, xf_n)[:, None]
    fade_out = 1.0 - fade_in
    core[:xf_n] = core[:xf_n] * fade_in + tail * fade_out
    return core


def render_two_cycle_seamless(loop_sec: float, render_cycle_fn, reverb_wet: float = 0.25) -> np.ndarray:
    """
    Render two consecutive full cycles so cycle 2 carries exact reverb & decay tails
    from cycle 1 into beat 0, yielding a zero-click bar-aligned loop without muting beat 0.
    """
    target_n = int(round(loop_sec * SR))
    splice_n = min(int(0.025 * SR), target_n // 8)
    total_sec = 2.0 * loop_sec + 3.0
    buf = np.zeros((int(math.ceil(total_sec * SR)), 2), dtype=np.float64)
    render_cycle_fn(buf, 0.0)
    render_cycle_fn(buf, loop_sec)
    wet = simple_stereo_reverb(buf, wet=reverb_wet)

    core = wet[target_n : 2 * target_n].copy()
    tail = wet[2 * target_n : 2 * target_n + splice_n]
    theta = np.linspace(0.0, math.pi / 2.0, splice_n)[:, None]
    core[:splice_n] = core[:splice_n] * np.sin(theta) + tail * np.cos(theta)
    return core


def save_wav(path: pathlib.Path, stereo: np.ndarray, target_peak_db: float = -6.0) -> None:
    peak = float(np.max(np.abs(stereo)))
    if peak > 1e-6:
        gain = (10.0 ** (target_peak_db / 20.0)) / peak
        stereo = stereo * gain
    pcm = np.clip(stereo * 32767.0, -32768.0, 32767.0).astype(np.int16)
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def build_era_1_thuong_co(out_path: pathlib.Path) -> None:
    """Era I: Am Vang Trong Dong Van Lang (62 BPM, 24 beats = 23.23s)."""
    beat = 60.0 / 62.0
    loop_sec = 24.0 * beat
    notes = {
        "D2": 73.42, "A2": 110.00,
        "D3": 146.83, "E3": 164.81, "G3": 196.00, "A3": 220.00, "B3": 246.94,
        "D4": 293.66, "E4": 329.63, "G4": 392.00, "A4": 440.00, "B4": 493.88,
        "D5": 587.33, "E5": 659.25, "G5": 783.99,
    }

    def render(buf: np.ndarray, offset: float) -> None:
        add_stereo(buf, offset, warm_drone([notes["D3"], notes["A3"]], loop_sec + 0.8, amp=0.075), pan=0.0)
        # Ceremonial Dong Son bronze drum across 6 bars (4 beats/bar)
        for bar in range(6):
            b0 = bar * 4.0
            add_stereo(buf, offset + (b0 + 0.0) * beat, bronze_drum(notes["D2"], 2.6, amp=0.64), pan=-0.08)
            add_stereo(buf, offset + (b0 + 2.0) * beat, bronze_drum(notes["A2"], 1.8, amp=0.38), pan=0.14)
            if bar % 2 == 1:
                add_stereo(buf, offset + (b0 + 3.5) * beat, bronze_drum(notes["A2"], 1.2, amp=0.28), pan=-0.12)

        # Ancient stone-chime & plucked dan tinh fifths
        plucks = [
            (0.0, "D4", 3.0, -0.25), (1.5, "A4", 2.4, 0.22), (3.0, "D5", 2.8, -0.15),
            (4.0, "B4", 2.6, 0.25), (5.5, "A4", 2.4, -0.20), (7.0, "G4", 2.8, 0.18),
            (8.0, "E4", 2.8, -0.22), (9.5, "G4", 2.4, 0.22), (11.0, "A4", 3.0, -0.12),
            (12.0, "D5", 3.2, 0.20), (13.5, "B4", 2.4, -0.24), (15.0, "A4", 2.8, 0.15),
            (16.0, "G4", 2.8, -0.20), (17.5, "A4", 2.4, 0.24), (19.0, "D5", 3.0, -0.15),
            (20.0, "E5", 2.8, 0.22), (21.5, "B4", 2.5, -0.20), (22.5, "A4", 2.8, 0.10),
        ]
        for b, n_name, dur, pan in plucks:
            sig = karplus_strong(notes[n_name], dur, decay=0.9968, brightness=0.38, pluck_cutoff=2300.0) * 0.34
            add_stereo(buf, offset + b * beat, sig, pan=pan)

        # Dawn bamboo flute phrases
        flute_phrases = [
            (1.0, "A4", 3.6, 0.18),
            (5.0, "D5", 3.8, -0.18),
            (10.0, "E5", 3.5, 0.16),
            (14.5, "B4", 3.6, -0.16),
            (18.5, "G4", 3.4, 0.14),
            (21.5, "D5", 3.2, -0.12),
        ]
        for b, n_name, dur, pan in flute_phrases:
            add_stereo(buf, offset + b * beat, bamboo_flute(notes[n_name], dur, amp=0.19), pan=pan)

    loop = render_two_cycle_seamless(loop_sec, render, reverb_wet=0.28)
    save_wav(out_path, loop, target_peak_db=-6.0)


def build_era_2_bac_thuoc(out_path: pathlib.Path) -> None:
    """Era II: Lua Ngam Giao Chau (54 BPM, 16 beats = 17.78s)."""
    beat = 60.0 / 54.0
    loop_sec = 16.0 * beat
    notes = {
        "D2": 73.42,
        "D3": 146.83, "F3": 174.61, "G3": 196.00, "A3": 220.00, "C4": 261.63,
        "D4": 293.66, "F4": 349.23, "G4": 392.00, "A4": 440.00, "Bb4": 466.16, "C5": 523.25, "D5": 587.33,
    }

    def render(buf: np.ndarray, offset: float) -> None:
        add_stereo(buf, offset, warm_drone([notes["D3"], notes["F3"], notes["A3"]], loop_sec + 0.8, amp=0.07), pan=0.0)
        # Resilient subterranean heartbeat pulse across 4 bars
        for bar in range(4):
            b0 = bar * 4.0
            add_stereo(buf, offset + (b0 + 0.0) * beat, heartbeat_drum(52.0, amp=0.55), pan=0.0)
            add_stereo(buf, offset + (b0 + 0.65) * beat, heartbeat_drum(48.0, amp=0.34), pan=-0.08)
            add_stereo(buf, offset + (b0 + 2.0) * beat, heartbeat_drum(54.0, amp=0.46), pan=0.06)
            add_stereo(buf, offset + (b0 + 2.65) * beat, heartbeat_drum(50.0, amp=0.28), pan=0.12)

        # Expressive Dan Bau Oan-mode solo phrases with pitch bends
        dan_bau_seq = [
            (0.0, "D4", "F4", 3.4, 0.36, 0.08),
            (3.5, "G4", "A4", 3.2, 0.34, -0.10),
            (6.5, "Bb4", "A4", 2.8, 0.32, 0.12),
            (9.0, "G4", "F4", 3.0, 0.33, -0.12),
            (11.5, "C4", "D4", 3.2, 0.35, 0.06),
            (14.0, "A3", "D4", 2.8, 0.30, -0.06),
        ]
        for b, f1, f2, dur, amp, pan in dan_bau_seq:
            add_stereo(buf, offset + b * beat, dan_bau(notes[f1], notes[f2], dur, amp=amp), pan=pan)

        # Sparse low zither accompaniment in D minor pentatonic
        low_plucks = [
            (0.0, "D3", 3.6, -0.25), (2.0, "A3", 3.0, 0.25),
            (4.0, "F3", 3.4, -0.22), (6.0, "C4", 3.0, 0.22),
            (8.0, "G3", 3.4, -0.24), (10.0, "D4", 3.0, 0.24),
            (12.0, "A3", 3.4, -0.20), (14.0, "D3", 3.6, 0.18),
        ]
        for b, n_name, dur, pan in low_plucks:
            sig = karplus_strong(notes[n_name], dur, decay=0.9965, brightness=0.32, pluck_cutoff=1900.0) * 0.28
            add_stereo(buf, offset + b * beat, sig, pan=pan)

    loop = render_two_cycle_seamless(loop_sec, render, reverb_wet=0.30)
    save_wav(out_path, loop, target_peak_db=-6.0)


def build_era_3_tu_chu(out_path: pathlib.Path) -> None:
    """Era III: Hao Khi Dai Viet (72 BPM, 24 beats = 20.00s)."""
    beat = 60.0 / 72.0
    loop_sec = 24.0 * beat
    notes = {
        "G3": 196.00, "D4": 293.66, "E4": 329.63, "G4": 392.00,
        "A4": 440.00, "B4": 493.88, "D5": 587.33, "E5": 659.25, "G5": 783.99,
    }

    def render(buf: np.ndarray, offset: float) -> None:
        # Noble Thang Long ceremonial drum & wood phach across 6 bars
        for bar in range(6):
            b0 = bar * 4.0
            add_stereo(buf, offset + (b0 + 0.0) * beat, war_drum(0.75, 72.0, 1.5, 0.42), pan=0.0)
            add_stereo(buf, offset + (b0 + 2.0) * beat, war_drum(0.55, 84.0, 1.3, 0.28), pan=0.10)
            add_stereo(buf, offset + (b0 + 1.0) * beat, wood_clack(0.14), pan=-0.30)
            add_stereo(buf, offset + (b0 + 3.0) * beat, wood_clack(0.14), pan=0.30)

        # Shimmering Nha Nhac temple bells every 8 beats
        for b, n_name, pan in [(0.0, "G3", -0.12), (8.0, "D4", 0.14), (16.0, "G3", -0.10)]:
            add_stereo(buf, offset + b * beat, bronze_bell(notes[n_name], 4.8, amp=0.18), pan=pan)

        # Bright imperial Dan Tranh melody & cascading arpeggios
        zither_seq = [
            (0.0, "G4", 2.4, -0.24), (0.5, "A4", 2.0, -0.10), (1.0, "B4", 2.2, 0.10), (2.0, "D5", 2.8, 0.24),
            (3.0, "E5", 2.4, -0.18), (3.5, "G5", 2.6, 0.22), (4.0, "D5", 2.6, -0.20), (5.0, "B4", 2.4, 0.18),
            (6.0, "A4", 2.6, -0.24), (7.0, "G4", 2.8, 0.20),
            (8.0, "D4", 2.4, -0.22), (9.0, "G4", 2.2, 0.16), (10.0, "A4", 2.4, -0.16), (11.0, "D5", 2.8, 0.24),
            (12.0, "E5", 2.6, -0.20), (13.0, "D5", 2.4, 0.18), (14.0, "B4", 2.6, -0.18), (15.0, "A4", 2.8, 0.22),
            (16.0, "G4", 2.4, -0.24), (17.0, "B4", 2.4, 0.18), (18.0, "D5", 2.6, -0.14), (19.0, "G5", 3.0, 0.22),
            (20.0, "E5", 2.6, -0.20), (21.0, "D5", 2.4, 0.18), (22.0, "B4", 2.4, -0.16), (23.0, "A4", 2.6, 0.14),
        ]
        for b, n_name, dur, pan in zither_seq:
            sig = karplus_strong(notes[n_name], dur, decay=0.9964, brightness=0.52, pluck_cutoff=3200.0) * 0.36
            add_stereo(buf, offset + b * beat, sig, pan=pan)
            if b % 4.0 == 0.0:
                bass = karplus_strong(notes["G3"], 2.8, decay=0.996, brightness=0.40) * 0.26
                add_stereo(buf, offset + b * beat, bass, pan=0.0)

        # Majestic flute harmony
        for b, n_name, dur, pan in [
            (2.0, "D5", 3.2, 0.18),
            (10.0, "B4", 3.2, -0.18),
            (18.0, "E5", 3.4, 0.15),
        ]:
            add_stereo(buf, offset + b * beat, bamboo_flute(notes[n_name], dur, amp=0.16), pan=pan)

    loop = render_two_cycle_seamless(loop_sec, render, reverb_wet=0.26)
    save_wav(out_path, loop, target_peak_db=-6.0)


def build_era_4_phan_tranh(out_path: pathlib.Path) -> None:
    """Era IV: Song Nuoc Mo Coi (78 BPM, 24 beats = 18.46s, 8 lilting 3/4 bars)."""
    beat = 60.0 / 78.0
    loop_sec = 24.0 * beat
    notes = {
        "C3": 130.81, "F3": 174.61, "G3": 196.00,
        "C4": 261.63, "D4": 293.66, "F4": 349.23, "G4": 392.00, "A4": 440.00,
        "C5": 523.25, "D5": 587.33, "F5": 698.46,
    }

    def render(buf: np.ndarray, offset: float) -> None:
        # Flowing Mekong / coastal river breeze cadence
        add_stereo(buf, offset, river_breeze(loop_sec + 0.6, wave_hz=0.22, amp=0.085), pan=0.0)

        # 8 bars of 3/4 Nam-tien moon lute (dan nguyet) wave arpeggios
        bar_patterns = [
            ("C4", "G4", "C5", "A4", "G4"),
            ("F4", "A4", "C5", "D5", "C5"),
            ("G4", "C5", "D5", "F5", "D5"),
            ("C4", "F4", "G4", "A4", "G4"),
            ("C4", "G4", "A4", "C5", "D5"),
            ("F4", "C5", "D5", "C5", "A4"),
            ("G4", "A4", "C5", "D5", "C5"),
            ("C4", "G4", "F4", "D4", "C4"),
        ]
        for bar_idx, pat in enumerate(bar_patterns):
            b0 = bar_idx * 3.0
            bass_note = "C3" if bar_idx % 2 == 0 else "F3"
            bass = karplus_strong(notes[bass_note], 2.2, decay=0.996, brightness=0.35, pluck_cutoff=1800.0) * 0.28
            add_stereo(buf, offset + b0 * beat, bass, pan=-0.05)

            sub_offsets = [0.0, 0.75, 1.5, 2.0, 2.5]
            pans = [-0.26, 0.20, -0.12, 0.26, -0.18]
            for off, n_name, pan in zip(sub_offsets, pat, pans):
                sig = karplus_strong(notes[n_name], 1.5, decay=0.9952, brightness=0.50, pluck_cutoff=2900.0) * 0.34
                add_stereo(buf, offset + (b0 + off) * beat, sig, pan=pan)

            if bar_idx % 2 == 0:
                add_stereo(buf, offset + (b0 + 0.0) * beat, heartbeat_drum(62.0, amp=0.24), pan=0.0)
                add_stereo(buf, offset + (b0 + 2.0) * beat, wood_clack(0.11), pan=0.32)

        # Southern lyrical bamboo flute soaring on bars 2, 4, 6, 8
        for b, n_name, dur, pan in [
            (3.0, "C5", 2.8, 0.16),
            (9.0, "G4", 2.8, -0.16),
            (15.0, "D5", 2.8, 0.18),
            (20.5, "A4", 2.6, -0.14),
        ]:
            add_stereo(buf, offset + b * beat, bamboo_flute(notes[n_name], dur, amp=0.17, vib_hz=5.6), pan=pan)

    loop = render_two_cycle_seamless(loop_sec, render, reverb_wet=0.24)
    save_wav(out_path, loop, target_peak_db=-6.0)


def build_era_5_can_kim(out_path: pathlib.Path) -> None:
    """Era V: Tram Tu Co Do & Chi Tu Cuong (58 BPM, 20 beats = 20.69s)."""
    beat = 60.0 / 58.0
    loop_sec = 20.0 * beat
    notes = {
        "D3": 146.83, "F3": 174.61, "G3": 196.00, "A3": 220.00, "C4": 261.63,
        "D4": 293.66, "E4": 329.63, "F4": 349.23, "G4": 392.00, "A4": 440.00,
        "C5": 523.25, "D5": 587.33, "E5": 659.25, "A5": 880.00,
    }

    def render(buf: np.ndarray, offset: float) -> None:
        # Subtle warm chamber drone: D3-A3
        add_stereo(buf, offset, warm_drone([notes["D3"], notes["A3"]], loop_sec + 0.8, amp=0.065), pan=0.0)

        # Thien Mu soft temple bell at opening & resolution (beat 12)
        add_stereo(buf, offset + 0.0 * beat, bronze_bell(notes["D3"], 5.2, amp=0.17), pan=-0.12)
        add_stereo(buf, offset + 12.0 * beat, bronze_bell(notes["A3"], 5.2, amp=0.18), pan=0.12)

        # Bars 1-3 (beats 0..12): Reflective Hue Co Cam chamber melody
        reflective_notes = [
            (0.0, "D4", 3.4, -0.20, -1.5),
            (2.0, "F4", 3.0, 0.18, -1.0),
            (3.5, "G4", 2.8, -0.15, -1.5),
            (5.0, "A4", 3.2, 0.20, -1.0),
            (7.0, "C5", 2.8, -0.18, -1.5),
            (8.5, "A4", 2.8, 0.15, -1.0),
            (10.0, "G4", 2.8, -0.20, -1.2),
            (11.0, "F4", 2.6, 0.16, -0.8),
        ]
        for b, n_name, dur, pan, slide in reflective_notes:
            add_stereo(buf, offset + b * beat, co_cam_tone(notes[n_name], dur, amp=0.38, slide_semitones=slide), pan=pan)

        # Bars 4-5 (beats 12..20): Hopeful resolution into open bright fifths (D-A-E-A5)
        hopeful_notes = [
            (12.0, "D4", 3.8, -0.22),
            (12.0, "A4", 3.8, 0.22),
            (14.0, "D5", 3.4, -0.15),
            (15.5, "E5", 3.2, 0.18),
            (17.0, "A4", 3.2, -0.18),
            (17.0, "E5", 3.2, 0.18),
            (18.5, "D5", 3.0, 0.0),
        ]
        for b, n_name, dur, pan in hopeful_notes:
            sig = karplus_strong(notes[n_name], dur, decay=0.9968, brightness=0.48, pluck_cutoff=3000.0) * 0.34
            add_stereo(buf, offset + b * beat, sig, pan=pan)

        # Flute: quiet reflective low phrase, lifting to bright fifth at resolution
        add_stereo(buf, offset + 4.5 * beat, bamboo_flute(notes["A4"], 3.6, amp=0.14), pan=-0.16)
        add_stereo(buf, offset + 13.5 * beat, bamboo_flute(notes["E5"], 4.2, amp=0.19), pan=0.14)

    loop = render_two_cycle_seamless(loop_sec, render, reverb_wet=0.30)
    save_wav(out_path, loop, target_peak_db=-6.0)


def build_ambient_history(out_path: pathlib.Path) -> None:
    beat = 60.0 / 64.0
    loop_sec = 32 * beat
    total_sec = loop_sec + LOOP_CROSSFADE_SEC + 1.5
    buf = np.zeros((int(total_sec * SR), 2), dtype=np.float64)
    notes = {
        "D3": 146.83, "A3": 220.00,
        "D4": 293.66, "E4": 329.63, "G4": 392.00, "A4": 440.00, "B4": 493.88,
        "D5": 587.33, "E5": 659.25, "G5": 783.99,
    }
    zither_seq = [
        (0.0, "D4", 2.8, -0.25), (1.0, "A4", 2.4, 0.2), (2.0, "B4", 2.6, -0.15), (3.0, "D5", 3.2, 0.25),
        (4.0, "E5", 2.8, -0.2), (5.5, "D5", 2.2, 0.15), (6.0, "B4", 2.8, -0.25), (7.0, "A4", 3.2, 0.2),
        (8.0, "G4", 2.6, -0.3), (9.0, "A4", 2.4, 0.1), (10.0, "D5", 3.0, -0.15), (11.5, "B4", 2.4, 0.25),
        (12.0, "A4", 2.8, -0.2), (13.5, "G4", 2.4, 0.2), (14.0, "E4", 3.2, -0.1), (15.0, "D4", 3.4, 0.15),
        (16.0, "D4", 2.8, 0.2), (17.0, "G4", 2.4, -0.2), (18.0, "A4", 2.6, 0.15), (19.0, "D5", 3.2, -0.25),
        (20.0, "G5", 2.8, 0.25), (21.5, "E5", 2.4, -0.15), (22.0, "D5", 2.8, 0.2), (23.0, "B4", 3.0, -0.2),
        (24.0, "A4", 2.8, 0.15), (25.5, "G4", 2.4, -0.2), (26.0, "E4", 2.8, 0.25), (27.0, "G4", 2.6, -0.15),
        (28.0, "A4", 3.2, 0.1), (29.5, "E4", 2.2, -0.2), (30.0, "D4", 3.5, 0.0),
    ]
    for b, n_name, dur, pan in zither_seq:
        sig = karplus_strong(notes[n_name], dur, decay=0.9965, brightness=0.42) * 0.42
        add_stereo(buf, b * beat, sig, pan=pan)
    for b, n_name, dur, pan in [
        (2.0, "A4", 3.8, 0.18), (7.5, "E5", 3.6, -0.18),
        (12.5, "D5", 3.4, 0.15), (18.5, "B4", 3.8, -0.15),
        (24.5, "G4", 3.5, 0.18), (28.5, "D5", 3.4, -0.1),
    ]:
        add_stereo(buf, b * beat, bamboo_flute(notes[n_name], dur, amp=0.19), pan=pan)
    for b, n_name, pan in [(0.0, "D3", -0.1), (8.0, "A3", 0.15), (16.0, "D3", -0.15), (24.0, "A3", 0.1)]:
        add_stereo(buf, b * beat, bronze_bell(notes[n_name], 5.5, amp=0.16), pan=pan)
    wet = simple_stereo_reverb(buf, wet=0.28)
    save_wav(out_path, make_seamless_loop(wet, loop_sec), target_peak_db=-6.0)


def build_battle_heroic(out_path: pathlib.Path) -> None:
    beat = 60.0 / 116.0
    loop_sec = 64 * beat
    total_sec = loop_sec + LOOP_CROSSFADE_SEC + 1.5
    buf = np.zeros((int(total_sec * SR), 2), dtype=np.float64)
    notes = {
        "D3": 146.83, "F3": 174.61, "G3": 196.00, "A3": 220.00, "C4": 261.63,
        "D4": 293.66, "F4": 349.23, "G4": 392.00, "A4": 440.00, "D5": 587.33,
    }
    for bar in range(16):
        b0 = bar * 4.0
        add_stereo(buf, (b0 + 0.0) * beat, war_drum(0.75, 64.0, 2.5, 0.85), pan=0.0)
        add_stereo(buf, (b0 + 1.5) * beat, war_drum(0.45, 78.0, 2.0, 0.55), pan=-0.2)
        add_stereo(buf, (b0 + 2.0) * beat, war_drum(0.60, 68.0, 2.3, 0.72), pan=0.15)
        add_stereo(buf, (b0 + 3.0) * beat, war_drum(0.40, 82.0, 1.8, 0.52), pan=-0.15)
        add_stereo(buf, (b0 + 3.5) * beat, war_drum(0.35, 86.0, 1.9, 0.48), pan=0.2)
        for off, p in [(0.5, -0.35), (1.0, 0.35), (2.5, -0.3), (3.25, 0.3)]:
            add_stereo(buf, (b0 + off) * beat, wood_clack(0.18), pan=p)
    for bar in range(0, 16, 2):
        add_stereo(buf, bar * 4.0 * beat, bronze_bell(notes["D3"], 4.2, amp=0.25), pan=0.05)
    motif = [
        (0.0, "D4"), (0.75, "D4"), (1.5, "F4"), (2.0, "G4"), (3.0, "A4"),
        (4.0, "D5"), (5.0, "A4"), (6.0, "G4"), (7.0, "F4"),
        (8.0, "D4"), (9.0, "F4"), (10.0, "G4"), (11.0, "A4"),
        (12.0, "A4"), (13.0, "G4"), (14.0, "F4"), (15.0, "D4"),
    ]
    for rep in range(4):
        base = rep * 16.0
        for b, n_name in motif:
            sig = karplus_strong(notes[n_name], 1.1, decay=0.994, brightness=0.58) * 0.44
            add_stereo(buf, (base + b) * beat, sig, pan=(-0.22 if rep % 2 == 0 else 0.22))
            if b in (0.0, 4.0, 8.0, 12.0):
                bass = karplus_strong(notes["D3"], 1.4, decay=0.995, brightness=0.45) * 0.38
                add_stereo(buf, (base + b) * beat, bass, pan=0.0)
    wet = simple_stereo_reverb(buf, wet=0.20)
    save_wav(out_path, make_seamless_loop(wet, loop_sec), target_peak_db=-5.5)


def main() -> None:
    parser = argparse.ArgumentParser(description="Synthesize 5 Era WAV themes for Dong Chay Su Viet.")
    parser.add_argument(
        "--all",
        action="store_true",
        help="Also regenerate legacy ambient-history.wav and battle-heroic.wav (disabled by default).",
    )
    args = parser.parse_args()

    root = pathlib.Path(__file__).resolve().parent.parent
    audio_dir = root / "public/audio"

    build_era_1_thuong_co(audio_dir / "era-1-thuong-co.wav")
    build_era_2_bac_thuoc(audio_dir / "era-2-bac-thuoc.wav")
    build_era_3_tu_chu(audio_dir / "era-3-tu-chu.wav")
    build_era_4_phan_tranh(audio_dir / "era-4-phan-tranh.wav")
    build_era_5_can_kim(audio_dir / "era-5-can-kim.wav")

    if args.all:
        build_ambient_history(audio_dir / "ambient-history.wav")
        build_battle_heroic(audio_dir / "battle-heroic.wav")

    print("Generated 5 Era theme WAV files successfully.")


if __name__ == "__main__":
    main()
