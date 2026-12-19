#!/usr/bin/env python3
"""E2E Playwright verification for Dong Chay Su Viet v1.0.0 (53 chapters / 56 scenes / 5 Eras)."""

from __future__ import annotations

import json
import os
import pathlib
import sys
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = os.environ.get("DCSV_URL", "http://127.0.0.1:3088")

ERA_SCENE_COUNTS = {
    "era-1": 6,
    "era-2": 6,
    "era-3": 15,
    "era-4": 12,
    "era-5": 17,
}

BATTLE_SCENES = [
    ("era-2", "scene-11", "bach-dang-938"),
    ("era-3", "scene-16", "nhu-nguyet-1077"),
    ("era-3", "scene-20", "bach-dang-1288"),
    ("era-3", "scene-26", "chi-lang-1427"),
    ("era-4", "scene-35", "rach-gam-1785"),
    ("era-4", "scene-38", "ngoc-hoi-dong-da-1789"),
]


def main() -> None:
    console_errors: list[str] = []
    page_errors: list[str] = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        # 1. Desktop 1440x900 verification
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()
        page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        page.on("pageerror", lambda err: page_errors.append(str(err)))

        page.goto(URL, wait_until="networkidle")
        page.wait_for_timeout(450)

        # Check all 5 Era tabs and segmented scene counts
        for era_id, expected_count in ERA_SCENE_COUNTS.items():
            tab = page.get_by_test_id(f"era-tab-{era_id}")
            assert tab.is_visible(), f"Missing {era_id} tab"
            tab.click()
            page.wait_for_timeout(300)
            cnt = page.locator("section[data-scene-id]").count()
            assert cnt == expected_count, f"{era_id}: expected {expected_count} scenes, got {cnt}"

        # Return to Era 1
        page.get_by_test_id("era-tab-era-1").click()
        page.wait_for_timeout(300)
        if page.locator('[data-testid="era-page-flip-overlay"]').count() == 1:
            page.locator('[data-testid="era-page-flip-overlay"]').click()
            page.wait_for_timeout(1200)
        assert page.get_by_test_id("right-timeline-rail").is_visible()
        assert page.get_attribute("html", "data-audio-mood") == "ambient"

        # 2. Wheel 1-step scroll: scene-01 -> scene-02
        page.mouse.move(500, 450)
        page.mouse.wheel(0, 120)
        page.wait_for_timeout(800)
        after_wheel = page.evaluate("() => window.localStorage.getItem('dcsv_last_scene_v1')")
        assert after_wheel == "scene-02", f"Expected 1-step wheel to land on scene-02, got {after_wheel}"
        assert page.get_attribute("html", "data-audio-mood") == "era-1"

        # 3. Cross-Era stepping (Era 1 last scene-06 -> Era 2 scene-07 via timeline-next-btn / ArrowDown)
        page.get_by_test_id("timeline-dot-scene-06").click()
        page.wait_for_timeout(750)
        assert page.get_attribute("html", "data-audio-mood") == "era-1"

        page.get_by_test_id("timeline-next-btn").click()
        page.wait_for_timeout(800)
        assert page.locator('section[data-scene-id="scene-07"]').is_visible(), "Expected cross-Era advance to scene-07"
        assert page.get_attribute("html", "data-audio-mood") == "era-2"

        # Cross-Era backward stepping (Era 2 first scene-07 -> Era 1 scene-06)
        page.get_by_test_id("timeline-prev-btn").click()
        page.wait_for_timeout(800)
        assert page.locator('section[data-scene-id="scene-06"]').is_visible(), "Expected cross-Era retreat to scene-06"
        assert page.get_attribute("html", "data-audio-mood") == "era-1"

        # Flip open the Era 1 cover before clicking next-era-cta inside scene-06
        if page.locator('[data-testid="era-flip-continue-btn"]').count() == 1:
            page.get_by_test_id("era-flip-continue-btn").click()
            page.wait_for_timeout(1150)

        # Also verify next-era-cta button on last scene of Era 1
        next_cta = page.locator('section[data-scene-id="scene-06"]').get_by_test_id("next-era-cta")
        assert next_cta.is_visible()
        next_cta.click()
        page.wait_for_timeout(750)
        assert page.locator('section[data-scene-id="scene-07"]').is_visible()
        assert page.get_attribute("html", "data-audio-mood") == "era-2"

        # 4. Era audio moods across all 5 Eras
        for era_id, sample_scene in [
            ("era-1", "scene-02"),
            ("era-2", "scene-08"),
            ("era-3", "scene-14"),
            ("era-4", "scene-29"),
            ("era-5", "scene-40"),
        ]:
            page.get_by_test_id(f"era-tab-{era_id}").click()
            page.wait_for_timeout(350)
            page.get_by_test_id(f"timeline-dot-{sample_scene}").click()
            page.wait_for_timeout(750)
            mood = page.get_attribute("html", "data-audio-mood")
            assert mood == era_id, f"{sample_scene}: expected audio mood {era_id}, got {mood}"

        # 5. Verify all 6 Hình-2 tactical battles, legend, Hoang Sa/Truong Sa & 4 phase buttons
        for era_id, scene_id, battle_id in BATTLE_SCENES:
            page.get_by_test_id(f"era-tab-{era_id}").click()
            page.wait_for_timeout(350)
            page.get_by_test_id(f"timeline-dot-{scene_id}").click()
            page.wait_for_timeout(750)
            assert page.get_attribute("html", "data-audio-mood") == "battle", f"{scene_id} should switch audio to battle"

            sec = page.locator(f'section[data-scene-id="{scene_id}"]')
            legend = sec.get_by_test_id("battle-legend")
            assert legend.is_visible(), f"Missing battle-legend on {scene_id}"
            legend_txt = legend.text_content() or ""
            sec_txt = sec.text_content() or ""
            assert "CHÚ GIẢI" in legend_txt, f"Missing CHÚ GIẢI in {battle_id}"
            assert "Hoàng Sa" in sec_txt and "Trường Sa" in sec_txt, f"Missing Hoang Sa/Truong Sa in {battle_id}"

            for suffix in ("all", "1", "2", "3"):
                btn = sec.get_by_test_id(f"battle-phase-{battle_id}-{suffix}")
                btn.click()
                page.wait_for_timeout(100)
                assert btn.get_attribute("aria-selected") == "true"

        # 6. Verify all 8 map stages clickable on TerritoryEvolutionMap
        page.get_by_test_id("era-tab-era-3").click()
        page.wait_for_timeout(350)
        page.get_by_test_id("timeline-dot-scene-27").click()
        page.wait_for_timeout(750)
        sec27 = page.locator('section[data-scene-id="scene-27"]')
        for stage_id in (
            "van-lang",
            "au-lac",
            "bac-thuoc",
            "dai-viet",
            "hong-duc-1471",
            "trinh-nguyen",
            "nam-tien-gia-dinh",
            "dai-nam-ba-ky",
        ):
            stage_btn = sec27.get_by_test_id(f"map-stage-{stage_id}")
            assert stage_btn.is_visible(), f"Missing map stage pill {stage_id}"
            if stage_id != "hong-duc-1471":
                stage_btn.click()
                page.wait_for_timeout(80)
                assert stage_btn.get_attribute("aria-selected") == "true"

        # 7. Verify Dynasty timeline chart through 1902 & all 4 period groups (on Era 5 scene-41)
        page.get_by_test_id("era-tab-era-5").click()
        page.wait_for_timeout(350)
        page.get_by_test_id("timeline-dot-scene-41").click()
        page.wait_for_timeout(750)
        sec41 = page.locator('section[data-scene-id="scene-41"]')
        sec41_txt = sec41.text_content() or ""
        assert "1902" in sec41_txt, "Dynasty timeline should cover up to 1902"
        for grp in ("bac-thuoc", "thong-nhat", "phan-tranh", "can-kim", "all"):
            fbtn = sec41.get_by_test_id(f"dynasty-filter-{grp}")
            fbtn.click()
            page.wait_for_timeout(80)
            assert fbtn.get_attribute("aria-selected") == "true"

        # 8. Verify diacritic-insensitive TOC search across all 56 scenes
        page.get_by_test_id("toc-open-btn").click()
        page.wait_for_timeout(250)
        search_input = page.get_by_test_id("toc-search-input")
        assert search_input.is_visible()
        search_input.fill("dien hong")
        page.wait_for_timeout(200)
        toc_match = page.locator('[role="dialog"] button', has_text="Diên Hồng").first
        assert toc_match.is_visible(), "Diacritic-insensitive search 'dien hong' should find scene-19"
        toc_match.click()
        page.wait_for_timeout(350)
        if page.locator('[data-testid="era-flip-continue-btn"]').count() == 1:
            page.get_by_test_id("era-flip-continue-btn").click()
            page.wait_for_timeout(1150)
        page.wait_for_timeout(450)
        assert page.locator('section[data-scene-id="scene-19"]').is_visible()

        # 9. Verify Entity detail drawer open & close
        sec19 = page.locator('section[data-scene-id="scene-19"]')
        entity_btn = sec19.locator('[data-testid^="entity-open-"]').first
        assert entity_btn.is_visible()
        entity_btn.click()
        page.wait_for_timeout(200)
        assert page.locator("#entity-drawer-title").is_visible()
        page.get_by_test_id("entity-drawer-close").click()
        page.wait_for_timeout(200)
        assert page.locator("#entity-drawer-title").count() == 0

        # 10. Verify localStorage persistence & resume-saved-btn across reload
        page.get_by_test_id("era-tab-era-5").click()
        page.wait_for_timeout(350)
        page.get_by_test_id("timeline-dot-scene-56").click()
        page.wait_for_timeout(750)
        page.reload(wait_until="networkidle")
        page.wait_for_timeout(450)
        page.get_by_test_id("era-tab-era-1").click()
        page.wait_for_timeout(300)
        assert page.get_by_test_id("resume-saved-btn").is_visible()

        # 11. Verify Light <-> Dark circular View Transitions theme toggle (FEAT-016)
        theme_btn = page.get_by_test_id("theme-toggle-btn")
        assert page.get_attribute("html", "data-theme") == "light"
        assert theme_btn.get_attribute("aria-pressed") == "false"
        assert page.locator('meta[name="theme-color"]').get_attribute("content") == "#FAF7F0"
        assert page.locator('[data-testid="theme-toggle-btn"] svg.theme-icon-spin').count() == 0

        btn_box = theme_btn.bounding_box()
        assert btn_box is not None, "Missing bounding box for theme-toggle-btn"
        cx = btn_box["x"] + btn_box["width"] / 2.0
        cy = btn_box["y"] + btn_box["height"] / 2.0
        vw_vh = page.evaluate("() => ({ w: window.innerWidth, h: window.innerHeight })")
        expected_r = (max(cx, vw_vh["w"] - cx) ** 2 + max(cy, vw_vh["h"] - cy) ** 2) ** 0.5

        theme_btn.click()
        page.wait_for_function("() => document.documentElement.getAttribute('data-theme') === 'dark'", timeout=2500)
        page.wait_for_function("() => !document.documentElement.classList.contains('theme-vt-active')", timeout=2500)

        vt_vars = page.evaluate(
            """() => {
                const st = document.documentElement.style;
                return {
                    x: parseFloat(st.getPropertyValue('--theme-vt-x')),
                    y: parseFloat(st.getPropertyValue('--theme-vt-y')),
                    r: parseFloat(st.getPropertyValue('--theme-vt-r')),
                    hasSpin: Boolean(document.querySelector('[data-testid="theme-toggle-btn"] svg.theme-icon-spin')),
                    saved: window.localStorage.getItem('dcsv_theme_v1'),
                    meta: document.querySelector('meta[name="theme-color"]')?.getAttribute('content'),
                };
            }"""
        )
        assert abs(vt_vars["x"] - cx) <= 2.0, f"--theme-vt-x mismatch: {vt_vars['x']} vs {cx}"
        assert abs(vt_vars["y"] - cy) <= 2.0, f"--theme-vt-y mismatch: {vt_vars['y']} vs {cy}"
        assert vt_vars["r"] >= expected_r - 2.0, f"--theme-vt-r too small: {vt_vars['r']} vs {expected_r}"
        assert vt_vars["hasSpin"] is True, "Expected .theme-icon-spin after theme toggle"
        assert theme_btn.get_attribute("aria-pressed") == "true"
        assert vt_vars["saved"] == "dark"
        assert vt_vars["meta"] == "#111318"

        # Verify theme persists across reload without flashing
        page.reload(wait_until="networkidle")
        page.wait_for_timeout(350)
        assert page.get_attribute("html", "data-theme") == "dark"
        reload_metas = page.evaluate(
            "() => Array.from(document.querySelectorAll('meta[name=\"theme-color\"]')).map(m => m.getAttribute('content'))"
        )
        assert reload_metas and all(c == "#111318" for c in reload_metas), f"Unexpected meta theme-color after reload: {reload_metas}"

        # Verify rapid multi-click safety (dark -> light -> dark -> light)
        theme_btn = page.get_by_test_id("theme-toggle-btn")
        theme_btn.click()
        page.wait_for_timeout(120)
        theme_btn.click()
        page.wait_for_timeout(120)
        theme_btn.click()
        page.wait_for_function("() => !document.documentElement.classList.contains('theme-vt-active')", timeout=3000)

        after_rapid = page.evaluate(
            """() => ({
                theme: document.documentElement.getAttribute('data-theme'),
                activeClass: document.documentElement.classList.contains('theme-vt-active'),
                saved: window.localStorage.getItem('dcsv_theme_v1'),
                metas: Array.from(document.querySelectorAll('meta[name="theme-color"]')).map(m => m.getAttribute('content')),
            })"""
        )
        assert after_rapid["theme"] == "light", f"Rapid click settled wrong theme: {after_rapid}"
        assert after_rapid["activeClass"] is False, "theme-vt-active stayed stuck after rapid click"
        assert after_rapid["saved"] == "light"
        assert after_rapid["metas"] and all(c == "#FAF7F0" for c in after_rapid["metas"]), f"Unexpected metas after rapid click: {after_rapid}"

        page.get_by_test_id("era-tab-era-1").click()
        page.wait_for_timeout(250)
        if page.locator('[data-testid="era-flip-continue-btn"]').count() == 1:
            page.get_by_test_id("era-flip-continue-btn").click()
            page.wait_for_timeout(1150)

        # 11b. Verify all 56 scenes fit desktop 1440x900 viewport below 120px header (BUG-005)
        checked_scenes = set()
        for era_id in ("era-1", "era-2", "era-3", "era-4", "era-5"):
            page.get_by_test_id(f"era-tab-{era_id}").click()
            page.wait_for_timeout(250)
            overflows = page.evaluate(
                """() => {
                    const out = [];
                    document.querySelectorAll('section[data-scene-id]').forEach((sec) => {
                        const content = sec.querySelector('.relative.z-10');
                        if (!content) return;
                        const rect = content.getBoundingClientRect();
                        out.push({ id: sec.getAttribute('data-scene-id'), h: Math.round(rect.height) });
                    });
                    return out;
                }"""
            )
            for item in overflows:
                checked_scenes.add(item["id"])
                assert item["h"] <= 780, f"{item['id']} content height {item['h']}px exceeds 780px desktop stage budget"
        assert len(checked_scenes) == 56, f"Expected 56 checked scenes, got {len(checked_scenes)}"

        page.get_by_test_id("era-tab-era-2").click()
        page.wait_for_timeout(300)
        page.get_by_test_id("timeline-dot-scene-12").click()
        page.wait_for_timeout(750)
        # Verify AUD-011: scene-12 defaults to 'bac-thuoc' period group matching the scene
        assert (
            page.locator('section[data-scene-id="scene-12"] [data-testid="dynasty-filter-bac-thuoc"]').get_attribute(
                "aria-selected"
            )
            == "true"
        ), "scene-12 should default to bac-thuoc dynasty filter"
        # Switch to 'all' (17 dynasties) to verify inner scroll container fits cleanly
        page.locator('section[data-scene-id="scene-12"] [data-testid="dynasty-filter-all"]').click()
        page.wait_for_timeout(150)
        scene12_metrics = page.evaluate(
            """() => {
                const sec = document.querySelector('section[data-scene-id="scene-12"]');
                const rp = sec?.querySelector('.reading-panel');
                const scroller = sec?.querySelector('[data-allow-inner-scroll="true"] .space-y-1, [data-allow-inner-scroll="true"]');
                const dynList = Array.from(sec?.querySelectorAll('[data-allow-inner-scroll="true"]') || []).pop();
                const visualCol = dynList?.parentElement;
                return {
                    rpBottom: rp ? Math.round(rp.getBoundingClientRect().bottom) : null,
                    visualBottom: visualCol ? Math.round(visualCol.getBoundingClientRect().bottom) : null,
                    dynScrollH: dynList ? dynList.scrollHeight : 0,
                    dynClientH: dynList ? dynList.clientHeight : 0,
                };
            }"""
        )
        assert scene12_metrics["rpBottom"] is not None and scene12_metrics["rpBottom"] <= 902, f"scene-12 reading-panel clips bottom: {scene12_metrics}"
        assert scene12_metrics["visualBottom"] is not None and scene12_metrics["visualBottom"] <= 902, f"scene-12 visual card clips bottom: {scene12_metrics}"
        assert scene12_metrics["dynScrollH"] > scene12_metrics["dynClientH"], f"scene-12 dynasty list should support inner scroll: {scene12_metrics}"

        # 11c. Verify manual non-auto-rotating 3D book page-flip (1000ms on click / scroll down / Space) (FEAT-014)
        page.get_by_test_id("era-tab-era-1").click()
        page.wait_for_timeout(300)
        if page.locator('[data-testid="era-page-flip-overlay"]').count() == 1:
            page.locator('[data-testid="era-page-flip-overlay"]').click()
            page.wait_for_timeout(1200)

        page.get_by_test_id("era-tab-era-2").click()
        flip_fwd = page.wait_for_selector('[data-testid="era-page-flip-overlay"]', state="attached", timeout=1000)
        assert flip_fwd.get_attribute("data-direction") == "forward", "Expected forward direction on era-1 -> era-2"
        assert flip_fwd.get_attribute("data-to-era") == "era-2", "Expected data-to-era=era-2"
        assert flip_fwd.get_attribute("data-phase") == "reading", "Expected initial reading phase"
        assert page.locator('[data-testid="era-flip-face-front"]').count() == 1, "Missing front face"
        assert page.locator('[data-testid="era-flip-face-back"]').count() == 1, "Missing back face"
        assert page.get_by_test_id("era-flip-continue-btn").is_visible(), "Missing continue CTA button"
        assert page.locator('[data-testid="era-flip-progress"]').count() == 0, "Auto countdown bar should be removed"

        # Wait 3800ms: cover MUST NOT auto-rotate
        page.wait_for_timeout(3800)
        assert page.get_attribute('[data-testid="era-page-flip-overlay"]', "data-phase") == "reading", "Cover must stay in reading phase without auto-flip"

        # Scroll up must NOT trigger flip; scroll down MUST trigger 1000ms flip
        page.mouse.move(720, 450)
        page.mouse.wheel(0, -120)
        page.wait_for_timeout(200)
        assert page.get_attribute('[data-testid="era-page-flip-overlay"]', "data-phase") == "reading", "Scroll up must not flip cover"

        page.mouse.wheel(0, 120)
        page.wait_for_timeout(150)
        assert page.get_attribute('[data-testid="era-page-flip-overlay"]', "data-phase") == "flipping", "Scroll down should trigger flipping phase immediately"
        page.wait_for_timeout(1150)
        assert page.locator('[data-testid="era-page-flip-overlay"]').count() == 0, "Scroll-triggered 1000ms flip did not unmount cleanly"

        # Click CTA button on backward transition
        page.get_by_test_id("era-tab-era-1").click()
        flip_bwd = page.wait_for_selector('[data-testid="era-page-flip-overlay"]', state="attached", timeout=1000)
        assert flip_bwd.get_attribute("data-direction") == "backward", "Expected backward direction on era-2 -> era-1"
        assert flip_bwd.get_attribute("data-to-era") == "era-1", "Expected data-to-era=era-1"
        assert flip_bwd.get_attribute("data-phase") == "reading"
        page.wait_for_timeout(250)
        page.get_by_test_id("era-flip-continue-btn").click()
        page.wait_for_timeout(150)
        assert page.get_attribute('[data-testid="era-page-flip-overlay"]', "data-phase") == "flipping", "Clicking CTA button should trigger flipping phase"
        page.wait_for_timeout(1150)
        assert page.locator('[data-testid="era-page-flip-overlay"]').count() == 0, "Button-clicked backward overlay did not unmount cleanly"

        # Rapid interruption + Space key flip: era-3 -> 200ms -> era-5 -> Space
        page.get_by_test_id("era-tab-era-3").click()
        page.wait_for_timeout(200)
        page.get_by_test_id("era-tab-era-5").click()
        page.wait_for_timeout(250)
        assert page.get_attribute('[data-testid="era-page-flip-overlay"]', "data-to-era") == "era-5"
        assert page.get_attribute('[data-testid="era-page-flip-overlay"]', "data-phase") == "reading"
        page.keyboard.press("Space")
        page.wait_for_timeout(150)
        assert page.get_attribute('[data-testid="era-page-flip-overlay"]', "data-phase") == "flipping", "Space should trigger flipping phase immediately"
        page.wait_for_timeout(1150)
        assert page.get_attribute("main", "data-active-era") == "era-5", "Rapid era switch should settle on era-5"
        assert page.locator('[data-testid="era-page-flip-overlay"]').count() == 0, "Rapid switch left a stuck flip overlay"

        context.close()

        # Verify prefers-reduced-motion disables the 3D overlay cleanly
        rm_ctx = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        rm_page = rm_ctx.new_page()
        rm_page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        rm_page.on("pageerror", lambda err: page_errors.append(str(err)))
        rm_page.goto(URL, wait_until="networkidle")
        rm_page.wait_for_timeout(300)
        rm_page.get_by_test_id("era-tab-era-2").click()
        rm_page.wait_for_timeout(150)
        assert rm_page.locator('[data-testid="era-page-flip-overlay"]').count() == 0, "Reduced motion should skip page-flip overlay"
        assert rm_page.get_attribute("main", "data-active-era") == "era-2"

        rm_page.evaluate(
            """() => {
                window.__vtCalls = 0;
                const orig = document.startViewTransition;
                if (typeof orig === 'function') {
                    document.startViewTransition = function(...args) {
                        window.__vtCalls += 1;
                        return orig.apply(this, args);
                    };
                }
            }"""
        )
        rm_theme_btn = rm_page.get_by_test_id("theme-toggle-btn")
        rm_theme_btn.click()
        rm_page.wait_for_timeout(150)
        assert rm_page.get_attribute("html", "data-theme") == "dark"
        assert rm_page.evaluate("() => window.__vtCalls") == 0, "Reduced motion must bypass startViewTransition"
        assert rm_page.evaluate("() => document.documentElement.classList.contains('theme-vt-active')") is False
        assert rm_page.locator('[data-testid="theme-toggle-btn"] svg.theme-icon-spin').count() == 0
        rm_theme_btn.click()
        rm_page.wait_for_timeout(150)
        assert rm_page.get_attribute("html", "data-theme") == "light"
        assert rm_page.evaluate("() => window.__vtCalls") == 0
        rm_ctx.close()

        # 11d. Verify 32 historical entity avatars & TOC Danh nhan tab (FEAT-008)
        av_ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        av_page = av_ctx.new_page()
        av_page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        av_page.on("pageerror", lambda err: page_errors.append(str(err)))
        av_page.goto(URL, wait_until="networkidle")
        av_page.get_by_test_id("era-tab-era-2").click()
        av_page.wait_for_timeout(400)
        av_page.get_by_test_id("timeline-dot-scene-11").click()
        av_page.wait_for_timeout(750)
        btn_nq = av_page.locator('#scene-11').get_by_test_id("entity-open-ngo-quyen")
        btn_nq.scroll_into_view_if_needed()
        av_page.wait_for_timeout(200)
        nq_img_ok = btn_nq.locator("img").evaluate("el => el.complete && el.naturalWidth >= 256")
        assert nq_img_ok, "Scene-11 ngo-quyen button avatar failed to load"

        btn_nq.click()
        av_page.wait_for_timeout(250)
        drawer_img_ok = av_page.locator('#entity-drawer-title').locator('..').locator('..').locator('img').evaluate(
            "el => el.complete && el.naturalWidth >= 256"
        )
        assert drawer_img_ok, "EntityDetailDrawer avatar failed to load"
        av_page.get_by_test_id("entity-drawer-close").click()
        av_page.wait_for_timeout(200)

        av_page.get_by_test_id("toc-open-btn").click()
        av_page.wait_for_timeout(250)
        av_page.get_by_test_id("toc-tab-entities").click()
        av_page.wait_for_timeout(200)
        assert av_page.locator('[data-testid^="toc-entity-item-"]').count() == 32, "Expected 32 entities in TOC tab"

        av_page.get_by_test_id("toc-search-input").fill("quang trung")
        av_page.wait_for_timeout(200)
        assert av_page.locator('[data-testid^="toc-entity-item-"]').count() == 1
        qt_item = av_page.get_by_test_id("toc-entity-item-quang-trung")
        assert qt_item.is_visible()
        qt_item.click()
        av_page.wait_for_timeout(250)
        assert "Quang Trung" in (av_page.locator("#entity-drawer-title").text_content() or "")
        qt_drawer_img = av_page.locator('#entity-drawer-title').locator('..').locator('..').locator('img').evaluate(
            "el => el.complete && el.naturalWidth >= 256"
        )
        assert qt_drawer_img, "Quang Trung drawer avatar failed to load"
        av_page.get_by_test_id("entity-drawer-close").click()

        # 11e. Verify 7 Lyria MP3 tracks HTTP 200, scene-56 ambient mood & audio playback toggle (FEAT-009)
        audio_cfg = json.loads((ROOT / "src/data/audio-config.json").read_text(encoding="utf-8"))
        for mood_key in ("ambient", "era-1", "era-2", "era-3", "era-4", "era-5", "battle"):
            src_rel = audio_cfg["tracks"][mood_key]["src"]
            assert src_rel.endswith(".mp3"), f"Expected .mp3 track for {mood_key}, got {src_rel}"
            resp = av_page.request.get(f"{URL}{src_rel}")
            assert resp.status == 200, f"GET {src_rel} returned {resp.status}"
            ctype = resp.headers.get("content-type", "")
            assert "audio/mpeg" in ctype, f"Unexpected content-type for {src_rel}: {ctype}"

        av_page.get_by_test_id("era-tab-era-5").click()
        av_page.wait_for_timeout(400)
        av_page.get_by_test_id("timeline-dot-scene-56").click()
        av_page.wait_for_timeout(750)
        assert av_page.get_attribute("html", "data-audio-mood") == "ambient", "scene-56 should use ambient mood"

        audio_btn = av_page.get_by_test_id("audio-toggle-btn")
        assert audio_btn.is_visible()
        audio_btn.click()
        av_page.wait_for_timeout(900)
        audio_state = av_page.get_attribute("html", "data-audio-state")
        assert audio_state in ("playing", "loading"), f"Unexpected audio state after toggle: {audio_state}"
        audio_btn.click()
        av_page.wait_for_timeout(200)
        av_ctx.close()

        # 12. Mobile 390x844 DPR=2 Skia ceiling check on longest Era (Era V: 17 scenes)
        m_ctx = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, has_touch=True)
        m_page = m_ctx.new_page()
        m_page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        m_page.on("pageerror", lambda err: page_errors.append(str(err)))
        m_page.goto(URL, wait_until="networkidle")
        m_page.wait_for_timeout(400)
        # Verify mobile artwork tab label renamed to "Tranh & Tư liệu" & body >= 15px (AUD-001, AUD-009)
        m_page.get_by_test_id("era-tab-era-2").click()
        m_page.wait_for_timeout(300)
        if m_page.locator('[data-testid="era-flip-continue-btn"]').count() == 1:
            m_page.get_by_test_id("era-flip-continue-btn").click()
            m_page.wait_for_timeout(1150)
        sec08_txt = m_page.locator('section[data-scene-id="scene-08"]').text_content() or ""
        assert "Thông tin Nhạc nền" not in sec08_txt, "Old mislabeled mobile tab must be gone"
        assert "Tranh & Tư liệu" in sec08_txt, "Expected renamed tab 'Tranh & Tư liệu' on artwork scene"
        body_fs = m_page.locator('section[data-scene-id="scene-08"] p.narrative-prose').first.evaluate(
            "el => parseFloat(getComputedStyle(el).fontSize)"
        )
        assert body_fs >= 15.0, f"Mobile body font size {body_fs}px < 15px"

        m_page.get_by_test_id("era-tab-era-5").click()
        m_page.wait_for_timeout(400)
        dims = m_page.evaluate(
            "() => ({ scrollHeight: document.documentElement.scrollHeight, scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth })"
        )
        physical_h = dims["scrollHeight"] * 2
        assert dims["scrollWidth"] <= dims["innerWidth"], f"Mobile horizontal overflow: {dims}"
        assert physical_h < 16384, f"Era V mobile physical height {physical_h}px exceeds 16384px Skia ceiling"
        m_ctx.close()

        # 12b. v1.5.0 checks: deep-link #scene-20, 375x667 drawer close visible, focus trap, dynasty focus, backward scroll-up flip
        sm_ctx = browser.new_context(viewport={"width": 375, "height": 667}, device_scale_factor=2, has_touch=True)
        sm_page = sm_ctx.new_page()
        sm_page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        sm_page.on("pageerror", lambda err: page_errors.append(str(err)))
        sm_page.goto(f"{URL}/#scene-20", wait_until="networkidle")
        sm_page.wait_for_timeout(500)
        assert sm_page.get_attribute("main", "data-active-era") == "era-3", "Deep-link #scene-20 must open era-3"
        assert sm_page.locator('[data-testid="era-page-flip-overlay"]').count() == 0, "Deep-link must not show era flip cover"
        sm_page.get_by_test_id("toc-open-btn").click()
        sm_page.wait_for_timeout(250)
        sm_page.get_by_test_id("toc-tab-entities").click()
        sm_page.wait_for_timeout(200)
        sm_page.locator('[data-testid^="toc-entity-item-"]').first.click()
        sm_page.wait_for_timeout(300)
        close_box = sm_page.get_by_test_id("entity-drawer-close").bounding_box()
        assert close_box is not None and close_box["y"] >= 0 and close_box["y"] + close_box["height"] <= 667, (
            f"Drawer close button clipped on 375x667: {close_box}"
        )
        sm_page.get_by_test_id("entity-drawer-close").click()
        sm_ctx.close()

        v15_ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        v15_page = v15_ctx.new_page()
        v15_page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        v15_page.on("pageerror", lambda err: page_errors.append(str(err)))
        v15_page.goto(URL, wait_until="networkidle")
        v15_page.wait_for_timeout(350)
        # Persistent h1 check across era-2 & era-5
        v15_page.get_by_test_id("era-tab-era-2").click()
        v15_page.wait_for_timeout(250)
        assert v15_page.locator("h1").count() == 1, "Expected 1 persistent h1 on era-2"
        if v15_page.locator('[data-testid="era-flip-continue-btn"]').count() == 1:
            v15_page.get_by_test_id("era-flip-continue-btn").click()
            v15_page.wait_for_timeout(1150)
        # Focus trap check on TOC & focus restoration
        toc_btn = v15_page.get_by_test_id("toc-open-btn")
        toc_btn.focus()
        toc_btn.click()
        v15_page.wait_for_timeout(250)
        for _ in range(15):
            v15_page.keyboard.press("Tab")
        in_dialog = v15_page.evaluate(
            "() => Boolean(document.activeElement && document.activeElement.closest('[role=\"dialog\"]'))"
        )
        assert in_dialog, "Focus escaped TOC dialog during Tab cycling"
        v15_page.keyboard.press("Escape")
        v15_page.wait_for_timeout(200)
        assert v15_page.evaluate("() => document.activeElement?.getAttribute('data-testid')") == "toc-open-btn", (
            "Focus was not restored to toc-open-btn after closing TOC"
        )
        # DynastyTimelineChart focus check on scene-12 vs scene-41
        v15_page.get_by_test_id("timeline-dot-scene-12").click()
        v15_page.wait_for_timeout(450)
        assert v15_page.locator('section[data-scene-id="scene-12"] [data-testid="dynasty-filter-bac-thuoc"]').get_attribute("aria-selected") == "true"
        v15_page.get_by_test_id("era-tab-era-5").click()
        v15_page.wait_for_timeout(250)
        if v15_page.locator('[data-testid="era-flip-continue-btn"]').count() == 1:
            v15_page.get_by_test_id("era-flip-continue-btn").click()
            v15_page.wait_for_timeout(1150)
        assert v15_page.locator("h1").count() == 1, "Expected 1 persistent h1 on era-5"
        v15_page.get_by_test_id("timeline-dot-scene-41").click()
        v15_page.wait_for_timeout(450)
        assert v15_page.locator('section[data-scene-id="scene-41"] [data-testid="dynasty-filter-can-kim"]').get_attribute("aria-selected") == "true"
        # Backward era flip should open on scroll UP (deltaY < 0) after guard
        v15_page.get_by_test_id("era-tab-era-4").click()
        v15_page.wait_for_timeout(750)
        assert v15_page.get_attribute('[data-testid="era-page-flip-overlay"]', "data-direction") == "backward"
        v15_page.mouse.move(700, 450)
        v15_page.mouse.wheel(0, -120)
        v15_page.wait_for_timeout(150)
        assert v15_page.get_attribute('[data-testid="era-page-flip-overlay"]', "data-phase") == "flipping", (
            "Scroll up must trigger backward era flip"
        )
        v15_page.wait_for_timeout(1150)
        v15_ctx.close()

        browser.close()

    assert not console_errors, f"Console errors: {console_errors}"
    assert not page_errors, f"Page errors: {page_errors}"

    print(
        f"E2E_V150_VERIFY_PASS: 5 Eras (56 scenes), cross-Era stepping, 7 Lyria MP3 tracks, "
        f"TOC focus trap & restore, deep-link #scene-20, 375x667 drawer close, backward flip scroll-up, "
        f"mobile 15px & Tranh & Tu lieu tab, dynasty focus matching, 8 map stages, 6 Hinh-2 battles, "
        f"32 entities, mobile Era V height {physical_h}px < 16384px, Light/Dark all verified."
    )


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"E2E_FAIL: {exc}", file=sys.stderr)
        sys.exit(1)
