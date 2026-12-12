"""Verify historical integrity against original Tran Trong Kim PDF (pp. 3-237), DESIGN.md, and media assets."""

from __future__ import annotations

import json
import pathlib
import re
import wave
import fitz
import numpy as np
import yaml

ROOT = pathlib.Path(__file__).resolve().parent.parent
PDF_PATH = pathlib.Path("/Users/khuonganvu/Downloads/viet-nam-su-luoc-tran-trong-kim1.pdf")


def _norm(s: str) -> str:
    s = s.replace("\n", " ").replace("–", "-").replace("“", '"').replace("”", '"')
    s = re.sub(r"-\s+", "-", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def test_design_md_frontmatter_valid() -> None:
    txt = (ROOT / "DESIGN.md").read_text(encoding="utf-8")
    parts = txt.split("---")
    assert len(parts) >= 3
    fm = yaml.safe_load(parts[1])
    assert fm["name"] == "Dòng Chảy Sử Việt"
    assert "colors" in fm and "typography" in fm
    for key in ("bg-canvas", "bg-surface", "ink-primary", "accent-cinnabar", "accent-bronze"):
        assert key in fm["colors"]
    for scale in ("display", "sans", "mono"):
        assert isinstance(fm["typography"][scale], dict)
        assert "fontFamily" in fm["typography"][scale]


def test_prototype_scenes_and_verbatim_quotes_in_pdf_scope() -> None:
    assert PDF_PATH.exists(), f"Missing PDF at {PDF_PATH}"
    doc = fitz.open(str(PDF_PATH))

    scenes_ts = (ROOT / "src/data/works/viet-nam-su-luoc/scenes-prototype.ts").read_text(encoding="utf-8")
    pages = [int(m) for m in re.findall(r"sourcePage:\s*(\d+)", scenes_ts)]
    assert len(pages) == 10, f"Expected 10 scenes, got {len(pages)}"
    for p in pages:
        assert 3 <= p <= 237, f"Out-of-scope page {p} (must stay within pp. 3-237 original text)"

    # Verify no references to 2001 appendix years or pages 238-252
    assert "1945–1995" not in scenes_ts
    assert "Niên Biểu" not in scenes_ts

    # Verify each verbatimQuote matches normalized text at the exact cited PDF page
    blocks = re.findall(
        r"sourcePage:\s*(\d+),\s*\n\s*verbatimQuote:\s*\n?\s*(['\"])(.*?)\2,",
        scenes_ts,
        flags=re.DOTALL,
    )
    assert len(blocks) == 10, f"Expected 10 verbatimQuote blocks, parsed {len(blocks)}"
    for page_str, _, quote in blocks:
        pno = int(page_str)
        pdf_txt = _norm(doc[pno - 1].get_text())
        q_clean = _norm(quote)
        # Allow "..." ellipsis when joining sentences on the same page
        segments = [seg.strip() for seg in q_clean.split("...") if seg.strip()]
        for seg in segments:
            assert seg in pdf_txt, f"Quote mismatch on PDF page {pno}: {seg!r}"


def test_bibliography_and_manifest_complete() -> None:
    manifest_ts = (ROOT / "src/data/works/viet-nam-su-luoc/manifest.ts").read_text(encoding="utf-8")
    assert manifest_ts.count("status: 'active'") == 2
    assert manifest_ts.count("status: 'planned'") == 3
    # 16 groupA + 10 groupB = 26 books
    assert "16. Hạnh-Thục ca" in manifest_ts
    assert "10. L'insurrection de Gia-định" in manifest_ts


def test_artworks_and_audio_assets_valid() -> None:
    for img_name in ("hero-dong-chay-su-viet.png", "era-1-thuong-co.png", "era-3-bach-dang-dong-a.png"):
        p = ROOT / "public/images/eras" / img_name
        assert p.exists() and p.stat().st_size > 20_000, f"Invalid artwork {p}"

    cfg = json.loads((ROOT / "src/data/audio-config.json").read_text(encoding="utf-8"))
    for key in ("ambient", "battle"):
        rel = cfg["tracks"][key]["src"].lstrip("/")
        wav_path = ROOT / "public" / rel
        assert wav_path.exists(), f"Missing audio {wav_path}"
        with wave.open(str(wav_path), "rb") as wf:
            assert wf.getnchannels() == 2
            sr = wf.getframerate()
            frames = wf.getnframes()
            dur = frames / sr
            assert dur >= 25.0, f"Audio too short: {dur:.2f}s"
            raw = np.frombuffer(wf.readframes(min(frames, sr * 5)), dtype=np.int16).astype(np.float64) / 32768.0
            rms = float(np.sqrt(np.mean(raw ** 2)))
            assert rms > 0.01, f"Audio appears silent (RMS={rms:.5f})"
