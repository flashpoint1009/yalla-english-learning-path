"""Run with: python3 -m unittest discover -s tests -p 'test_farida_celebration.py'."""
import unittest
from playwright.sync_api import sync_playwright


class FaridaCelebrationTests(unittest.TestCase):
    def setUp(self):
        self.playwright = sync_playwright().start()
        self.browser = self.playwright.chromium.launch(headless=True)
        self.page = self.browser.new_page(viewport={"width": 394, "height": 674})
        self.page.goto('http://localhost:8080/', wait_until='networkidle')
        self.page.get_by_role('button', name='يلا نبدأ سوا').click()
        self.page.get_by_role('button', name='سؤال الدرس', exact=True).click()

    def tearDown(self):
        self.browser.close()
        self.playwright.stop()

    def test_correct_answer_celebrates_and_retry_clears(self):
        self.page.get_by_role('button', name="A I'm fine, thank you!").click()
        self.page.get_by_role('button', name='اتأكد من إجابتي').click()
        celebration = self.page.get_by_test_id('farida-celebration')
        celebration.wait_for(state='visible')
        self.page.get_by_role('button', name='نجرب تاني').click()
        self.assertEqual(celebration.count(), 0)
        self.page.get_by_role('button', name="A I'm fine, thank you!").click()
        self.page.get_by_role('button', name='اتأكد من إجابتي').click()
        celebration.wait_for(state='visible')
        self.page.get_by_role('button', name='اقفل الاحتفال').click()
        self.assertEqual(celebration.count(), 0)

    def test_wrong_answer_does_not_celebrate(self):
        self.page.get_by_role('button', name='B Good night').click()
        self.page.get_by_role('button', name='اتأكد من إجابتي').click()
        self.assertIn('ولا يهمك', self.page.get_by_role('status').filter(has_text='ولا يهمك').inner_text())
        self.assertEqual(self.page.get_by_test_id('farida-celebration').count(), 0)

    def test_celebration_automatically_disappears(self):
        self.page.get_by_role('button', name="A I'm fine, thank you!").click()
        self.page.get_by_role('button', name='اتأكد من إجابتي').click()
        celebration = self.page.get_by_test_id('farida-celebration')
        celebration.wait_for(state='visible')
        celebration.wait_for(state='detached', timeout=6000)
        self.assertTrue(self.page.get_by_role('button', name='نجرب تاني').is_enabled())
