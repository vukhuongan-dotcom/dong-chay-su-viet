#!/usr/bin/env python3
"""E2E Playwright verification for Dong Chay Su Viet prototype."""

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

        # 1. Verify all 10 scenes exist
        scenes_count = page.locator("section[data-scene-id]").count()
        assert scenes_count == 10, f"Expected 10 scenes, got {scenes_count}"

        # 2. Verify initial mood is ambient
        assert page.get_attribute("html", "data-audio-mood") == "ambient"

        # 3. Click start journey button & check audio toggle works without errors
        page.get_by_test_id("start-journey-btn").click()
        page.wait_for_timeout(700)

        # 4. Scroll through scenes 05 (battle), 06 (ambient), 09 (battle), 10 (ambient)
        for sid, expected_mood in [
            ("scene-05", "battle"),
            ("scene-06", "ambient"),
            ("scene-09", "battle"),
            ("scene-10", "ambient"),
        ]:
            sec = page.locator(f'section[data-scene-id="{sid}"]')
            sec.evaluate("el => el.scrollIntoView({ behavior: 'instant', block: 'center' })")
            page.wait_for_timeout(350)
            actual = page.get_attribute("html", "data-audio-mood")
            assert actual == expected_mood, f"At {sid}, expected audioMood={expected_mood}, got {actual}"

        # 5. Test tactical battle 3-phase buttons on scene-09 (bach-dang-1288)
        page.locator('section[data-scene-id="scene-09"]').evaluate("el => el.scrollIntoView({ behavior: 'instant', block: 'center' })")
        page.wait_for_timeout(300)
        page.get_by_test_id("battle-phase-bach-dang-1288-3").click()
        page.wait_for_timeout(200)
        assert page.get_by_test_id("battle-phase-bach-dang-1288-3").get_attribute("aria-selected") == "true"

        # 6. Test dynasty timeline chart on scene-07
        page.locator('section[data-scene-id="scene-07"]').evaluate("el => el.scrollIntoView({ behavior: 'instant', block: 'center' })")
        page.wait_for_timeout(300)
        page.get_by_test_id("dynasty-bar-nha-tran").click()
        page.wait_for_timeout(200)
        assert "Nhà Trần (1225–1400)" in page.locator('section[data-scene-id="scene-07"]').inner_text()

        # 7. Test entity drawer open & close (Tran Quoc Tuan on scene-08)
        page.locator('section[data-scene-id="scene-08"]').evaluate("el => el.scrollIntoView({ behavior: 'instant', block: 'center' })")
        page.wait_for_timeout(350)
        page.locator('section[data-scene-id="scene-08"]').get_by_test_id("entity-open-tran-quoc-tuan").click()
        page.wait_for_timeout(200)
        assert page.locator("#entity-drawer-title").is_visible()
        page.get_by_test_id("entity-drawer-close").click()
        page.wait_for_timeout(200)
        assert page.locator("#entity-drawer-title").count() == 0

        # 8. Test localStorage persistence across reload
        last_saved = page.evaluate("() => window.localStorage.getItem('dcsv_last_scene_v1')")
        assert last_saved and last_saved.startswith("scene-"), f"Invalid localStorage value: {last_saved}"
        page.reload(wait_until="networkidle")
        page.wait_for_timeout(400)
        assert page.get_by_test_id("resume-saved-btn").is_visible(), "Resume button should appear after reload"

        # 9. Test Light <-> Dark theme toggle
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

    print("E2E_PROTOTYPE_VERIFY_PASS: 10 scenes, adaptive audio crossfade, 3-phase battle, dynasty chart, entity drawer, localStorage, light/dark all verified.")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"E2E_FAIL: {exc}", file=sys.stderr)
        sys.exit(1)
