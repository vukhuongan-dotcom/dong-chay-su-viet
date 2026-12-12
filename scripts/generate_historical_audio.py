#!/usr/bin/env python3
"""
Generate 2 seamless-looping stereo WAV soundtracks for Dong Chay Su Viet:
  1. public/audio/ambient-history.wav  -- Vietnamese pentatonic plucked zither + bamboo flute + temple bell (64 BPM)
  2. public/audio/battle-heroic.wav    -- Heroic war drums + bronze gong + driving low pentatonic motif (116 BPM)

Run:
  ~/.ag-venv/bin/python3 scripts/generate_historical_audio.py
"""

from __future__ import annotations

import math
import pathlib
import wave
import numpy as np
from scipy.signal import butter, lfilter

SR = 22050
LOOP_CROSSFADE_SEC = 2.0


def lowpass(sig: np.ndarray, cutoff_hz: float, order: int = 2) -> np.ndarray:
    nyq = 0.5 * SR
    b, a = butter(order, min(0.95, cutoff_hz / nyq), btype="low")
    return lfilter(b, a, sig)


def karplus_strong(freq: float, dur_sec: float, decay: float = 0.996, brightness: float = 0.45) -> np.ndarray:
    n_samples = int(dur_sec * SR)
    period = max(2, int(round(SR / freq)))
    rng = np.random.default_rng(seed=int(freq * 100) % 10000)
    buf = rng.uniform(-1.0, 1.0, period)
    # Soften initial pluck transient
    buf = lowpass(buf, 2800.0, order=1)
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


def bamboo_flute(freq: float, dur_sec: float, amp: float = 0.18) -> np.ndarray:
    n = int(dur_sec * SR)
    t = np.arange(n) / SR
    vib = 1.0 + 0.0055 * np.sin(2.0 * np.pi * 5.2 * t) * np.minimum(1.0, t / 0.4)
    phase = 2.0 * np.pi * np.cumsum(freq * vib) / SR
    tone = (
        0.78 * np.sin(phase)
        + 0.16 * np.sin(2.0 * phase)
        + 0.06 * np.sin(3.0 * phase)
    )
    rng = np.random.default_rng(seed=int(freq * 37) % 10000)
    breath = lowpass(rng.normal(0.0, 0.035, n), 1800.0)
    att = np.minimum(1.0, t / 0.25)
    rel = np.minimum(1.0, (dur_sec - t) / 0.35)
    return amp * (tone + breath) * att * rel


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


def wood_clack(amp: float = 0.25) -> np.ndarray:
    n = int(0.12 * SR)
    t = np.arange(n) / SR
    sig = (np.sin(2 * np.pi * 880 * t) + 0.6 * np.sin(2 * np.pi * 1340 * t)) * np.exp(-42.0 * t)
    return amp * sig * np.minimum(1.0, t / 0.002)


def add_stereo(buf: np.ndarray, start_sec: float, mono: np.ndarray, pan: float = 0.0) -> None:
    """pan in [-1, 1]"""
    idx = int(round(start_sec * SR))
    if idx >= buf.shape[0]:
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


def build_ambient_history(out_path: pathlib.Path) -> None:
    # 64 BPM -> 1 beat = 0.9375s -> 32 beats = 30.0s loop (+2s tail)
    beat = 60.0 / 64.0
    loop_sec = 32 * beat
    total_sec = loop_sec + LOOP_CROSSFADE_SEC + 1.5
    buf = np.zeros((int(total_sec * SR), 2), dtype=np.float64)

    # Vietnamese pentatonic (D4, E4, G4, A4, B4, D5, E5, G5)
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

    # Warm bamboo flute phrases floating gently on top
    flute_seq = [
        (2.0, "A4", 3.8, 0.18), (7.5, "E5", 3.6, -0.18),
        (12.5, "D5", 3.4, 0.15), (18.5, "B4", 3.8, -0.15),
        (24.5, "G4", 3.5, 0.18), (28.5, "D5", 3.4, -0.1),
    ]
    for b, n_name, dur, pan in flute_seq:
        add_stereo(buf, b * beat, bamboo_flute(notes[n_name], dur, amp=0.19), pan=pan)

    # Temple bronze bell marks every 8 beats
    for b, n_name, pan in [(0.0, "D3", -0.1), (8.0, "A3", 0.15), (16.0, "D3", -0.15), (24.0, "A3", 0.1)]:
        add_stereo(buf, b * beat, bronze_bell(notes[n_name], 5.5, amp=0.16), pan=pan)

    wet = simple_stereo_reverb(buf, wet=0.28)
    loop = make_seamless_loop(wet, loop_sec)
    save_wav(out_path, loop, target_peak_db=-6.0)


def build_battle_heroic(out_path: pathlib.Path) -> None:
    # 116 BPM -> 1 beat = 0.51724s -> 64 beats = 33.10s loop
    beat = 60.0 / 116.0
    loop_sec = 64 * beat
    total_sec = loop_sec + LOOP_CROSSFADE_SEC + 1.5
    buf = np.zeros((int(total_sec * SR), 2), dtype=np.float64)

    notes = {
        "D3": 146.83, "F3": 174.61, "G3": 196.00, "A3": 220.00, "C4": 261.63,
        "D4": 293.66, "F4": 349.23, "G4": 392.00, "A4": 440.00, "D5": 587.33,
    }

    # Driving war drum rhythm (4-beat bars across 64 beats)
    for bar in range(16):
        b0 = bar * 4.0
        add_stereo(buf, (b0 + 0.0) * beat, war_drum(0.75, 64.0, 2.5, 0.85), pan=0.0)
        add_stereo(buf, (b0 + 1.5) * beat, war_drum(0.45, 78.0, 2.0, 0.55), pan=-0.2)
        add_stereo(buf, (b0 + 2.0) * beat, war_drum(0.60, 68.0, 2.3, 0.72), pan=0.15)
        add_stereo(buf, (b0 + 3.0) * beat, war_drum(0.40, 82.0, 1.8, 0.52), pan=-0.15)
        add_stereo(buf, (b0 + 3.5) * beat, war_drum(0.35, 86.0, 1.9, 0.48), pan=0.2)
        # Wood clacks accenting urgency
        for off, p in [(0.5, -0.35), (1.0, 0.35), (2.5, -0.3), (3.25, 0.3)]:
            add_stereo(buf, (b0 + off) * beat, wood_clack(0.18), pan=p)

    # Resonant bronze war gong every 8 beats
    for bar in range(0, 16, 2):
        add_stereo(buf, bar * 4.0 * beat, bronze_bell(notes["D3"], 4.2, amp=0.25), pan=0.05)

    # Heroic urgent plucked motif (D minor pentatonic)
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
    loop = make_seamless_loop(wet, loop_sec)
    save_wav(out_path, loop, target_peak_db=-5.5)


def main() -> None:
    root = pathlib.Path(__file__).resolve().parent.parent
    build_ambient_history(root / "public/audio/ambient-history.wav")
    build_battle_heroic(root / "public/audio/battle-heroic.wav")
    print("Generated ambient-history.wav and battle-heroic.wav successfully.")


if __name__ == "__main__":
    main()
