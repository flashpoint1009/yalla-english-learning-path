"""Studio requires the password Emad1009."""
import unittest
from playwright.sync_api import sync_playwright

class StudioGateTests(unittest.TestCase):
    def setUp(self):
        self.p = sync_playwright().start(); self.b = self.p.chromium.launch(headless=True); self.page = self.b.new_page()
        self.page.goto('http://localhost:8080/builder', wait_until='networkidle')
    def tearDown(self): self.b.close(); self.p.stop()
    def test_wrong_password_is_rejected(self):
        self.page.get_by_label('كلمة السر').fill('wrong'); self.page.get_by_role('button', name='ادخل').click()
        self.assertTrue(self.page.get_by_role('alert').is_visible())
    def test_correct_password_opens_studio(self):
        self.page.get_by_label('كلمة السر').fill('Emad1009'); self.page.get_by_role('button', name='ادخل').click()
        self.page.wait_for_timeout(500)
        self.assertEqual(self.page.get_by_label('كلمة السر').count(), 0)

if __name__ == '__main__': unittest.main()
