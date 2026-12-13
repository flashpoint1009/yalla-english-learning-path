"""Public discovery and draft exclusion rules."""
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path
from playwright.sync_api import sync_playwright

class SeoRoutesTests(unittest.TestCase):
    def setUp(self):
        self.p = sync_playwright().start()
        self.browser = self.p.chromium.launch(headless=True)
        self.page = self.browser.new_page()

    def tearDown(self):
        self.browser.close()
        self.p.stop()

    def test_public_home_is_indexable_with_self_canonical(self):
        self.page.goto('http://localhost:8080/', wait_until='networkidle')
        self.page.wait_for_function("document.querySelector('link[rel=canonical]') !== null")
        self.assertEqual(self.page.locator('link[rel=canonical]').count(), 1)
        self.assertEqual(self.page.locator('link[rel=canonical]').get_attribute('href'), 'https://farida.storhup.com/')
        self.assertIn('index, follow', self.page.locator('meta[name=robots]').get_attribute('content'))

    def test_builder_is_excluded_from_indexing(self):
        self.page.goto('http://localhost:8080/builder', wait_until='networkidle')
        self.page.wait_for_function("document.querySelector('meta[name=robots]').content === 'noindex, nofollow'")
        self.assertEqual(self.page.locator('link[rel=canonical]').get_attribute('href'), 'https://farida.storhup.com/builder')

    def test_draft_preview_is_excluded_from_indexing(self):
        self.page.goto('http://localhost:8080/?preview=school', wait_until='networkidle')
        self.page.wait_for_function("document.querySelector('meta[name=robots]').content === 'noindex, nofollow'")
        self.assertEqual(self.page.locator('meta[name=robots]').count(), 1)

    def test_sitemap_contains_only_public_home(self):
        root = ET.parse(Path('public/sitemap.xml')).getroot()
        urls = [node.text for node in root.findall('{http://www.sitemaps.org/schemas/sitemap/0.9}url/{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
        self.assertEqual(urls, ['https://farida.storhup.com/'])
