"""Verify historical integrity against original Tran Trong Kim PDF (pp. 3-237), DESIGN.md, and media assets for v1.0.0."""

from __future__ import annotations

import json
import pathlib
import re
import subprocess
import fitz
import numpy as np
import yaml
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
PDF_PATH = pathlib.Path("/Users/khuonganvu/Downloads/viet-nam-su-luoc-tran-trong-kim1.pdf")

EXPECTED_ERAS = {
    "era-1": list(range(1, 7)),
    "era-2": list(range(7, 13)),
    "era-3": list(range(13, 28)),
    "era-4": list(range(28, 40)),
    "era-5": list(range(40, 57)),
}

BATTLE_SCENE_INDICES = {11, 16, 20, 26, 35, 38}
AMBIENT_SCENE_INDICES = {1, 56}

EXPECTED_MAP_STAGES = {
    "van-lang",
    "au-lac",
    "bac-thuoc",
    "dai-viet",
    "hong-duc-1471",
    "trinh-nguyen",
    "nam-tien-gia-dinh",
    "dai-nam-ba-ky",
}

EXPECTED_BATTLES = {
    "bach-dang-938",
    "nhu-nguyet-1077",
    "bach-dang-1288",
    "chi-lang-1427",
    "rach-gam-1785",
    "ngoc-hoi-dong-da-1789",
}


def _norm(s: str) -> str:
    s = s.replace("\n", " ").replace("–", "-").replace("—", "-").replace("“", '"').replace("”", '"')
    s = s.replace("’", "'").replace("‘", "'")
    s = re.sub(r"-\s+", "-", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def _extract_ts_string_field(block: str, field: str) -> str | None:
    """Extract a JS/TS single-quoted, double-quoted, or backtick string field value with escape support."""
    m = re.search(rf"\b{re.escape(field)}\s*:\s*\n?\s*(['\"`])", block)
    if not m:
        return None
    quote = m.group(1)
    i = m.end()
    chars: list[str] = []
    while i < len(block):
        ch = block[i]
        if ch == "\\":
            if i + 1 < len(block):
                nxt = block[i + 1]
                if nxt == "n":
                    chars.append("\n")
                elif nxt == "t":
                    chars.append("\t")
                else:
                    chars.append(nxt)
                i += 2
                continue
        if ch == quote:
            return "".join(chars)
        chars.append(ch)
        i += 1
    return None


def _split_scene_blocks(scenes_ts: str) -> list[str]:
    """Split scenes-full.ts array items reliably by `id: 'scene-XX'` boundaries."""
    starts = [m.start() for m in re.finditer(r"\bid\s*:\s*['\"]scene-\d{2}['\"]", scenes_ts)]
    blocks: list[str] = []
    for idx, pos in enumerate(starts):
        end = starts[idx + 1] if idx + 1 < len(starts) else len(scenes_ts)
        blocks.append(scenes_ts[pos:end])
    return blocks


def _split_entity_blocks(entities_ts: str) -> list[str]:
    """Split HISTORICAL_ENTITIES entries cleanly."""
    m_start = re.search(r"export const HISTORICAL_ENTITIES\b", entities_ts)
    m_end = re.search(r"export const DYNASTY_RECORDS\b", entities_ts)
    assert m_start and m_end, "Missing HISTORICAL_ENTITIES or DYNASTY_RECORDS in entities.ts"
    section = entities_ts[m_start.end():m_end.start()]
    starts = [m.start() for m in re.finditer(r"^\s*['\"][a-z0-9-]+['\"]\s*:\s*\{", section, flags=re.MULTILINE)]
    blocks: list[str] = []
    for idx, pos in enumerate(starts):
        end = starts[idx + 1] if idx + 1 < len(starts) else len(section)
        blocks.append(section[pos:end])
    return blocks


def _quote_matches_pdf(doc: fitz.Document, pno: int, quote: str) -> bool:
    assert 3 <= pno <= 237, f"Out-of-scope page {pno} (must stay within pp. 3-237)"
    pages_window = [p for p in (pno - 1, pno, pno + 1) if 3 <= p <= 237]
    exact_txt = _norm(doc[pno - 1].get_text())
    window_txt = _norm(" ".join(doc[p - 1].get_text() for p in pages_window))
    q_clean = _norm(quote)
    segments = [seg.strip() for seg in q_clean.split("...") if seg.strip()]
    assert segments, f"Empty quote on page {pno}"
    return all(seg in exact_txt or seg in window_txt for seg in segments)


def test_design_md_frontmatter_valid() -> None:
    txt = (ROOT / "DESIGN.md").read_text(encoding="utf-8")
    parts = txt.split("---")
    assert len(parts) >= 3
    fm = yaml.safe_load(parts[1])
    assert fm["name"] == "Dòng Chảy Sử Việt"
    assert "colors" in fm and "typography" in fm
    for key in ("bg-canvas", "bg-surface", "ink-primary", "accent-cinnabar", "accent-bronze", "tactic-enemy", "tactic-river"):
        assert key in fm["colors"]
    for scale in ("display", "sans"):
        assert isinstance(fm["typography"][scale], dict)
        assert "fontFamily" in fm["typography"][scale]


def test_full_56_scenes_53_chapters_and_verbatim_quotes_in_pdf_scope() -> None:
    assert PDF_PATH.exists(), f"Missing PDF at {PDF_PATH}"
    doc = fitz.open(str(PDF_PATH))

    full_path = ROOT / "src/data/works/viet-nam-su-luoc/scenes-full.ts"
    assert full_path.exists(), f"Missing {full_path}"
    scenes_ts = full_path.read_text(encoding="utf-8")

    # Verify scenes-prototype.ts re-exports FULL_SCENES as PROTOTYPE_SCENES
    proto_ts = (ROOT / "src/data/works/viet-nam-su-luoc/scenes-prototype.ts").read_text(encoding="utf-8")
    assert "FULL_SCENES" in proto_ts and "PROTOTYPE_SCENES" in proto_ts

    # Verify no references to 2001 appendix years or pages 238-252
    assert "1945–1995" not in scenes_ts
    assert "1945-1995" not in scenes_ts
    assert "Niên Biểu" not in scenes_ts

    blocks = _split_scene_blocks(scenes_ts)
    assert len(blocks) == 56, f"Expected 56 scenes, got {len(blocks)}"

    seen_ids: list[str] = []
    seen_indices: list[int] = []
    seen_artworks: list[str] = []
    chapters_by_part: dict[str, set[str]] = {"I": set(), "II": set(), "III": set(), "IV": set(), "V": set()}

    for b in blocks:
        sid = _extract_ts_string_field(b, "id")
        idx_m = re.search(r"\bindex\s*:\s*(\d+)", b)
        era_id = _extract_ts_string_field(b, "eraId")
        vmode = _extract_ts_string_field(b, "visualMode")
        art = _extract_ts_string_field(b, "artworkSrc")
        mood = _extract_ts_string_field(b, "audioMood")
        part = _extract_ts_string_field(b, "part")
        chapter = _extract_ts_string_field(b, "chapter")
        page_m = re.search(r"\bsourcePage\s*:\s*(\d+)", b)
        quote = _extract_ts_string_field(b, "verbatimQuote")

        assert sid and idx_m and era_id and vmode and art and mood and part and chapter and page_m and quote, (
            f"Incomplete scene block near {sid!r}"
        )
        idx = int(idx_m.group(1))
        pno = int(page_m.group(1))

        seen_ids.append(sid)
        seen_indices.append(idx)
        seen_artworks.append(art)

        assert sid == f"scene-{idx:02d}", f"Scene id {sid} mismatch index {idx}"
        assert era_id in EXPECTED_ERAS, f"Invalid eraId {era_id} on {sid}"
        assert idx in EXPECTED_ERAS[era_id], f"Scene {idx} placed in wrong era {era_id}"

        if idx in BATTLE_SCENE_INDICES:
            expected_mood = "battle"
        elif idx in AMBIENT_SCENE_INDICES:
            expected_mood = "ambient"
        else:
            expected_mood = era_id
        assert mood == expected_mood, f"Scene {sid} audioMood={mood}, expected {expected_mood}"
        if idx == 56:
            assert vmode == "epilogue", f"Scene 56 visualMode must be 'epilogue', got {vmode}"

        assert 3 <= pno <= 237, f"Scene {sid} out-of-scope sourcePage={pno}"
        assert _quote_matches_pdf(doc, pno, quote), f"Quote mismatch on {sid} PDF page {pno}: {quote!r}"

        pm = re.search(r"Phần\s+(I|II|III|IV|V)\b", part)
        cm = re.search(r"Chương\s+([IVX]+)\b", chapter)
        if pm and cm:
            chapters_by_part[pm.group(1)].add(cm.group(1))

    assert seen_indices == list(range(1, 57)), "Scene indices must be contiguous 1..56"
    assert seen_ids == [f"scene-{i:02d}" for i in range(1, 57)]
    assert len(set(seen_artworks)) == 56, f"Expected 56 unique artworks, got {len(set(seen_artworks))}"

    # Assert all 53 chapters across Parts I..V are covered (4 + 6 + 15 + 12 + 16 = 53)
    expected_chapter_counts = {"I": 4, "II": 6, "III": 15, "IV": 12, "V": 16}
    total_chapters = sum(len(v) for v in chapters_by_part.values())
    for part_roman, exp_count in expected_chapter_counts.items():
        got = len(chapters_by_part[part_roman])
        assert got == exp_count, f"Part {part_roman}: expected {exp_count} chapters, got {got} ({sorted(chapters_by_part[part_roman])})"
    assert total_chapters == 53, f"Expected 53 total chapters, got {total_chapters}"


def test_bibliography_and_manifest_complete() -> None:
    manifest_ts = (ROOT / "src/data/works/viet-nam-su-luoc/manifest.ts").read_text(encoding="utf-8")
    assert manifest_ts.count("status: 'active'") == 5, "All 5 eras must be active in v1.0.0"
    assert manifest_ts.count("status: 'planned'") == 0
    assert "pageRangeMin: 3" in manifest_ts
    assert "pageRangeMax: 237" in manifest_ts
    # 16 groupA + 10 groupB = 26 books
    assert "16. Hạnh-Thục ca" in manifest_ts
    assert "10. L'insurrection de Gia-định" in manifest_ts


def test_artworks_56_unique_and_valid_on_disk() -> None:
    scenes_ts = (ROOT / "src/data/works/viet-nam-su-luoc/scenes-full.ts").read_text(encoding="utf-8")
    artwork_paths = re.findall(r"artworkSrc:\s*['\"](/images/eras/[^'\"]+\.(?:png|webp))['\"]", scenes_ts)
    assert len(artwork_paths) == 56, f"Expected 56 scenes to have artworkSrc, found {len(artwork_paths)}"
    assert len(set(artwork_paths)) == 56, f"Duplicate artworkSrc detected: {len(set(artwork_paths))}/56"

    for rel in artwork_paths:
        p = ROOT / "public" / rel.lstrip("/")
        assert p.exists() and p.stat().st_size > 20_000, f"Invalid scene artwork {p}"
        with Image.open(p) as im:
            im.verify()
        with Image.open(p) as im2:
            w, h = im2.size
            assert w >= 800 and h >= 450, f"Artwork {p} resolution too small: {w}x{h}"

    relief_map = ROOT / "public/images/maps/vietnam-relief-base.webp"
    assert relief_map.exists() and relief_map.stat().st_size > 30_000, f"Invalid relief map {relief_map}"
    assert not list((ROOT / "public/images").rglob("*.png")), "All legacy PNGs must be converted to WebP and quarantined (Zero-RM)"
    eras_768 = list((ROOT / "public/images/eras-768").glob("*.webp"))
    assert len(eras_768) == 56, f"Expected 56 mobile 768w WebP artworks, got {len(eras_768)}"
    thumbs = list((ROOT / "public/images/avatars-thumb").glob("*.webp"))
    assert len(thumbs) == 32, f"Expected 32 avatar thumbs, got {len(thumbs)}"
    for tp in thumbs:
        with Image.open(tp) as im:
            assert im.format == "WEBP" and im.size == (256, 256), f"Thumb {tp} must be 256x256 WEBP"


def test_audio_assets_7_valid_lyria_mp3s() -> None:
    assert not list((ROOT / "public/audio").glob("*.wav")), "Old WAV files must be quarantined (Rule v2:R15)"
    cfg = json.loads((ROOT / "src/data/audio-config.json").read_text(encoding="utf-8"))
    for key in ("era-1", "era-2", "era-3", "era-4", "era-5", "battle", "ambient"):
        assert key in cfg["tracks"], f"Missing audio track key {key}"
        rel = cfg["tracks"][key]["src"].lstrip("/")
        mp3_path = ROOT / "public" / rel
        assert mp3_path.suffix == ".mp3", f"Expected MP3 asset for {key}, got {mp3_path}"
        assert mp3_path.exists(), f"Missing audio {mp3_path}"

        probe = subprocess.run(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_entries",
                "stream=codec_name,sample_rate,channels:format=duration",
                "-of",
                "json",
                str(mp3_path),
            ],
            capture_output=True,
            text=True,
            check=True,
        )
        info = json.loads(probe.stdout)
        stream = info["streams"][0]
        dur = float(info["format"]["duration"])
        assert stream["codec_name"] == "mp3", f"{mp3_path} codec mismatch: {stream['codec_name']}"
        assert int(stream["sample_rate"]) == 44100, f"{mp3_path} sample_rate != 44100"
        assert int(stream["channels"]) == 2, f"{mp3_path} must be stereo"
        min_dur = 20.0 if key == "battle" else 45.0
        assert dur >= min_dur, f"Audio {mp3_path} too short: {dur:.2f}s (< {min_dur}s)"

        pcm_proc = subprocess.run(
            ["ffmpeg", "-v", "error", "-i", str(mp3_path), "-t", "15", "-f", "f32le", "-acodec", "pcm_f32le", "-"],
            capture_output=True,
            check=True,
        )
        samples = np.frombuffer(pcm_proc.stdout, dtype=np.float32)
        rms = float(np.sqrt(np.mean(samples.astype(np.float64) ** 2)))
        assert rms > 0.02, f"Audio {mp3_path} RMS too low ({rms:.5f})"

    unique_seven = {cfg["tracks"][k]["src"] for k in ("era-1", "era-2", "era-3", "era-4", "era-5", "battle", "ambient")}
    assert len(unique_seven) == 7, "Expected 7 distinct Lyria MP3 files for era-1..5, battle, and ambient"


def test_entities_30_dynasties_to_1902_and_6_battles() -> None:
    doc = fitz.open(str(PDF_PATH))
    entities_ts = (ROOT / "src/data/works/viet-nam-su-luoc/entities.ts").read_text(encoding="utf-8")
    scenes_ts = (ROOT / "src/data/works/viet-nam-su-luoc/scenes-full.ts").read_text(encoding="utf-8")

    ent_blocks = _split_entity_blocks(entities_ts)
    assert len(ent_blocks) >= 30, f"Expected >= 30 historical entities, got {len(ent_blocks)}"

    entity_ids: set[str] = set()
    for b in ent_blocks:
        eid = _extract_ts_string_field(b, "id")
        quote = _extract_ts_string_field(b, "quote")
        page_m = re.search(r"\bsourcePage\s*:\s*(\d+)", b)
        assert eid and quote and page_m, f"Incomplete entity block: {b[:80]!r}"
        pno = int(page_m.group(1))
        assert 3 <= pno <= 237, f"Entity {eid} out-of-scope sourcePage={pno}"
        assert _quote_matches_pdf(doc, pno, quote), f"Entity {eid} quote mismatch on page {pno}: {quote!r}"
        entity_ids.add(eid)

    # Every featuredEntityIds referenced in scenes-full.ts must exist in HISTORICAL_ENTITIES
    for m in re.finditer(r"featuredEntityIds\s*:\s*\[([^\]]*)\]", scenes_ts):
        refs = re.findall(r"['\"]([a-z0-9-]+)['\"]", m.group(1))
        for ref in refs:
            assert ref in entity_ids, f"Scene references unknown entity id: {ref}"

    # Verify DYNASTY_RECORDS covers all 4 groups and extends to 1902
    m_dyn = re.search(r"export const DYNASTY_RECORDS\b.*?(?=export const BATTLE_TACTICS\b)", entities_ts, flags=re.DOTALL)
    assert m_dyn, "Missing DYNASTY_RECORDS section"
    dyn_sec = m_dyn.group(0)
    groups = set(re.findall(r"periodGroup\s*:\s*['\"]([^'\"]+)['\"]", dyn_sec))
    assert {"bac-thuoc", "thong-nhat", "phan-tranh", "can-kim"}.issubset(groups), f"Missing dynasty groups: {groups}"
    end_years = [int(y) for y in re.findall(r"endYear\s*:\s*(\d+)", dyn_sec)]
    assert max(end_years) >= 1902, f"Dynasty timeline must reach 1902, got max {max(end_years)}"
    for dp in [int(p) for p in re.findall(r"sourcePage\s*:\s*(\d+)", dyn_sec)]:
        assert 3 <= dp <= 237

    # Verify BATTLE_TACTICS covers all 6 battles with 3 phases each
    m_bat = re.search(r"export const BATTLE_TACTICS\b.*", entities_ts, flags=re.DOTALL)
    assert m_bat, "Missing BATTLE_TACTICS section"
    bat_sec = m_bat.group(0)
    for bid in EXPECTED_BATTLES:
        assert f"'{bid}'" in bat_sec or f'"{bid}"' in bat_sec, f"Missing battle {bid} in BATTLE_TACTICS"
    assert len(re.findall(r"\bstep\s*:\s*1\b", bat_sec)) >= 6
    assert len(re.findall(r"\bstep\s*:\s*2\b", bat_sec)) >= 6
    assert len(re.findall(r"\bstep\s*:\s*3\b", bat_sec)) >= 6


def test_map_stages_8_and_battles_6_in_components() -> None:
    types_ts = (ROOT / "src/data/works/viet-nam-su-luoc/types.ts").read_text(encoding="utf-8")
    map_tsx = (ROOT / "src/components/visuals/TerritoryEvolutionMap.tsx").read_text(encoding="utf-8")
    battle_tsx = (ROOT / "src/components/visuals/BattleTacticalStage.tsx").read_text(encoding="utf-8")

    for stage in EXPECTED_MAP_STAGES:
        assert stage in types_ts, f"Missing MapStageId {stage} in types.ts"
        assert stage in map_tsx, f"Missing MapStageId {stage} in TerritoryEvolutionMap.tsx"

    for bid in EXPECTED_BATTLES:
        assert bid in types_ts, f"Missing BattleId {bid} in types.ts"
        assert bid in battle_tsx, f"Missing BattleId {bid} in BattleTacticalStage.tsx"


def test_avatars_32_unique_and_valid_on_disk() -> None:
    entities_ts = (ROOT / "src/data/works/viet-nam-su-luoc/entities.ts").read_text(encoding="utf-8")
    ent_blocks = _split_entity_blocks(entities_ts)
    assert len(ent_blocks) == 32, f"Expected 32 entities, got {len(ent_blocks)}"

    avatar_paths: list[str] = []
    for b in ent_blocks:
        eid = _extract_ts_string_field(b, "id")
        av = _extract_ts_string_field(b, "avatarSrc")
        assert eid and av == f"/images/avatars/{eid}.webp", f"Entity {eid} has invalid avatarSrc {av!r}"
        avatar_paths.append(av)

        p = ROOT / "public" / av.lstrip("/")
        assert p.exists(), f"Missing avatar file {p}"
        sz = p.stat().st_size
        assert 5_000 < sz < 250_000, f"Avatar file {p} size {sz} out of range (5KB..250KB)"
        with Image.open(p) as im:
            im.verify()
        with Image.open(p) as im2:
            assert im2.format == "WEBP", f"Avatar {p} must be WEBP, got {im2.format}"
            assert im2.size == (512, 512), f"Avatar {p} must be 512x512, got {im2.size}"

    assert len(set(avatar_paths)) == 32, "Duplicate avatarSrc paths detected"


def test_theme_view_transition_css_contract() -> None:
    css = (ROOT / "src/app/globals.css").read_text(encoding="utf-8")
    assert "html.theme-vt-active::view-transition-new(root)" in css
    assert "520ms" in css
    assert "cubic-bezier(0.4, 0, 0.2, 1)" in css
    assert "clip-path: circle(" in css
    assert "--theme-vt-x" in css and "--theme-vt-y" in css and "--theme-vt-r" in css
    assert ".theme-icon-spin" in css
    assert "420ms" in css
    assert "pointer-events: none" in css
    reduced_blocks = re.findall(r"@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)", css)
    assert len(reduced_blocks) == 1, f"Expected exactly 1 prefers-reduced-motion block, got {len(reduced_blocks)}"
    # Verify Light --accent-bronze meets WCAG AA >= 4.5:1 against --bg-surface (#F3EDE0)
    def _lum(hex_c: str) -> float:
        h = hex_c.lstrip("#")
        rgb = [int(h[i:i+2], 16) / 255.0 for i in (0, 2, 4)]
        lin = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
        return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]
    m_br = re.search(r"--accent-bronze:\s*(#[0-9A-Fa-f]{6})", css)
    m_sf = re.search(r"--bg-surface:\s*(#[0-9A-Fa-f]{6})", css)
    assert m_br and m_sf
    l1, l2 = _lum(m_br.group(1)), _lum(m_sf.group(1))
    ratio = (max(l1, l2) + 0.05) / (min(l1, l2) + 0.05)
    assert ratio >= 4.5, f"Light --accent-bronze ({m_br.group(1)}) contrast on {m_sf.group(1)} is {ratio:.2f}:1 (< 4.5:1)"

