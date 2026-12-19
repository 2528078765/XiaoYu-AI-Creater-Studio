"""Optional offline UI tests. Requires a local Playwright + Chromium installation."""
import json
from pathlib import Path
import unittest

from playwright.sync_api import sync_playwright

MOTION = Path(__file__).resolve().parents[1] / "assets" / "motion"


class MotionPreview(unittest.TestCase):
    def setUp(self):
        pw = sync_playwright().start()
        self.addCleanup(pw.stop)
        browser = pw.chromium.launch(headless=True)
        self.addCleanup(browser.close)
        context = browser.new_context(offline=True)
        self.addCleanup(context.close)
        self.page = context.new_page()
        self.page.set_default_timeout(5000)
        self.errors = []
        self.page.on("pageerror", lambda err: self.errors.append(str(err)))

    def tearDown(self):
        self.assertEqual(self.errors, [])

    def test_alternate_attribution(self):
        records = json.loads((MOTION / "index.json").read_text(encoding="utf-8"))["items"]
        main = next(r for r in records if r["id"] == "T06")
        alt, = main["alternates"]
        page = self.page
        page.goto((MOTION / "index.html").as_uri())
        for term in ("T06-R02", "插画", "T06 插画"):
            page.locator("#query").fill(term)
            self.assertEqual(page.locator("#count").inner_text(), "1 / 59")
            card = page.locator("article:visible")
            self.assertEqual(card.count(), 1)
            self.assertEqual(card.locator("textarea").count(), 2)
            for item in (main, alt):
                details = card.locator("details").filter(has_text=item["attribution"])
                self.assertEqual(details.count(), 1)
                credit = details.locator("textarea").input_value()
                self.assertIn(item["attribution"] + " · " + item["changes"], credit)
            page.locator("#reset").click()
            self.assertEqual(page.locator("#count").inner_text(), "59 / 59")
        page.locator("#query").fill("插画")
        page.locator("article:visible").get_by_text("播放插画版", exact=True).click()
        self.assertEqual(page.url, (MOTION / alt["player"]).as_uri())

    def test_scene_timing(self):
        page = self.page
        page.goto((MOTION / "templates/P-A03/preview.html").as_uri())
        slider = page.locator("#range")
        self.assertGreater(int(slider.input_value()), 101)
        page.locator("#play").click()
        for scene, frames in (("settings", 102), ("usage", 459), ("settings", 102)):
            page.locator("#fields select").select_option(scene)
            self.assertEqual(page.locator("#play").inner_text(), "播放")
            self.assertEqual(int(slider.get_attribute("max")), frames - 1)
            self.assertLess(int(slider.input_value()), frames)
            self.assertEqual(float(page.locator("#view svg > g").first.get_attribute("opacity")), 1)
            self.assertIn(f"30 fps · {frames} 帧", page.locator("#timing").inner_text())
            self.assertIn(f"/ {frames / 30:.2f} s", page.locator("#out").inner_text())
        self.assertIn("打开设置面板", page.locator("#view").text_content())
        slider.evaluate("el=>{el.value=100;el.dispatchEvent(new Event('input'))}")
        page.locator("#play").click()
        page.wait_for_function("Number(document.querySelector('#range').value)<90")
        with page.expect_download() as result:
            page.locator("#save").click()
        props = json.loads(result.value.path().read_text(encoding="utf-8"))
        self.assertEqual(props, {"item": {"props": {"scene": "settings"}}})


if __name__ == "__main__":
    unittest.main(verbosity=2)
