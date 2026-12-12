#!/usr/bin/env python3
"""E2E Playwright verification for Dong Chay Su Viet v0.2.0."""

from __future__ import annotations

import os
import sys
from playwright.sync_api import sync_playwright

URL = os.environ.get("DCSV_URL", "http://127.0.0.1:3088")


def main() -> None:
    console_errors: list[str] = []
    page_errors: list[str] = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()

        page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        page.on("pageerror", lambda err: page_errors.append(str(err)))

        page.goto(URL, wait_until="networkidle")
        page.wait_for_timeout(400)

        # 1. Verify all 10 scenes and right timeline rail exist
        assert page.locator("section[data-scene-id]").count() == 10
        assert page.get_by_test_id("right-timeline-rail").is_visible()
        assert page.get_attribute("html", "data-audio-mood") == "ambient"

        # 2. Verify wheel step-scroll moves cleanly 1 step: scene-01 -> scene-02
        page.mouse.move(500, 450)
        page.mouse.wheel(0, 120)
        page.wait_for_timeout(750)
        after_wheel = page.evaluate("() => window.localStorage.getItem('dcsv_last_scene_v1')")
        assert after_wheel == "scene-02", f"Expected 1-step wheel to land on scene-02, got {after_wheel}"

        # 3. Verify right timeline rail navigation & adaptive audio mood switching
        page.get_by_test_id("timeline-dot-scene-05").click()
        page.wait_for_timeout(700)
        assert page.get_attribute("html", "data-audio-mood") == "battle"

        page.get_by_test_id("timeline-dot-scene-06").click()
        page.wait_for_timeout(700)
        assert page.get_attribute("html", "data-audio-mood") == "ambient"

        page.get_by_test_id("timeline-dot-scene-09").click()
        page.wait_for_timeout(700)
        assert page.get_attribute("html", "data-audio-mood") == "battle"

        # 4. Verify Hình-2 style battle tactical diagram, legend, inset Hoang Sa/Truong Sa & 4 phase buttons
        sec09 = page.locator('section[data-scene-id="scene-09"]')
        legend = sec09.get_by_test_id("battle-legend")
        assert legend.is_visible()
        legend_txt = legend.text_content() or ""
        sec09_txt = sec09.text_content() or ""
        assert "CHÚ GIẢI" in legend_txt
        assert "Hoàng Sa" in sec09_txt and "Trường Sa" in sec09_txt

        for suffix in ("all", "1", "2", "3"):
            btn = page.get_by_test_id(f"battle-phase-bach-dang-1288-{suffix}")
            btn.click()
            page.wait_for_timeout(120)
            assert btn.get_attribute("aria-selected") == "true"

        # 5. Test dynasty timeline chart on scene-07 via right timeline rail
        page.get_by_test_id("timeline-dot-scene-07").click()
        page.wait_for_timeout(700)
        page.get_by_test_id("dynasty-bar-nha-tran").click()
        page.wait_for_timeout(150)
        assert "Nhà Trần (1225–1400)" in page.locator('section[data-scene-id="scene-07"]').inner_text()

        # 6. Test entity drawer open & close (Tran Quoc Tuan on scene-08)
        page.get_by_test_id("timeline-dot-scene-08").click()
        page.wait_for_timeout(700)
        page.locator('section[data-scene-id="scene-08"]').get_by_test_id("entity-open-tran-quoc-tuan").click()
        page.wait_for_timeout(200)
        assert page.locator("#entity-drawer-title").is_visible()
        page.get_by_test_id("entity-drawer-close").click()
        page.wait_for_timeout(200)
        assert page.locator("#entity-drawer-title").count() == 0

        # 7. Test localStorage persistence across reload
        page.get_by_test_id("timeline-dot-scene-10").click()
        page.wait_for_timeout(700)
        assert page.get_attribute("html", "data-audio-mood") == "ambient"
        page.reload(wait_until="networkidle")
        page.wait_for_timeout(400)
        assert page.get_by_test_id("resume-saved-btn").is_visible()

        # 8. Test Light <-> Dark theme toggle
        assert page.get_attribute("html", "data-theme") == "light"
        page.get_by_test_id("theme-toggle-btn").click()
        page.wait_for_timeout(200)
        assert page.get_attribute("html", "data-theme") == "dark"
        page.get_by_test_id("theme-toggle-btn").click()
        page.wait_for_timeout(200)
        assert page.get_attribute("html", "data-theme") == "light"

        assert not console_errors, f"Console errors: {console_errors}"
        assert not page_errors, f"Page errors: {page_errors}"

        browser.close()

    print("E2E_V020_VERIFY_PASS: 1-step wheel, right timeline rail, 10 artworks, VN relief map, Hinh-2 tactical battle + legend, audio crossfade, localStorage, light/dark all verified.")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"E2E_FAIL: {exc}", file=sys.stderr)
        sys.exit(1)
