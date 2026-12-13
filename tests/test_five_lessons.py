import re
import unittest
from playwright.sync_api import sync_playwright

LESSONS = [
    {
        'title': 'أول يوم في المدرسة',
        'phrases': ['Good morning!', 'How are you?', "I'm fine, thank you!"],
        'clips': ['good_morning', 'schoolHowAreYou', 'schoolFine'],
        'answer': "I'm fine, thank you!",
        'completion': 'schoolComplete',
    },
    {
        'title': 'في باص المدرسة',
        'phrases': ['Can I sit here?', 'Where do you live?', 'Thank you, have a nice day!'],
        'clips': ['sit_here', 'busWhereLive', 'busDriverThanks'],
        'answer': 'Thank you, have a nice day!',
        'completion': 'busComplete',
    },
    {
        'title': 'جوة الفصل',
        'phrases': ['Open your book!', 'A pencil, please!', 'Close your book!'],
        'clips': ['classOpenBook', 'classPencil', 'classCloseBook'],
        'answer': 'Open your book!',
        'completion': 'classComplete',
    },
    {
        'title': 'وقت الفسحة',
        'phrases': ["Let's play!", 'Do you want an apple?', 'That was fun!'],
        'clips': ['recessLetsPlay', 'recessApple', 'recessFun'],
        'answer': "Let's play!",
        'completion': 'recessComplete',
    },
    {
        'title': 'مشوار مع بابا وماما',
        'phrases': ["I'm hungry!", 'One ice cream, please!', 'Chocolate, please!'],
        'clips': ['familyHungry', 'familyIceCream', 'familyChocolate'],
        'answer': 'One ice cream, please!',
        'completion': 'familyComplete',
    },
]

class FiveLessonsTests(unittest.TestCase):
    def setUp(self):
        self.playwright = sync_playwright().start()
        self.browser = self.playwright.chromium.launch(headless=True)
        self.page = self.browser.new_page(viewport={'width': 394, 'height': 674})
        self.page.add_init_script("""
        window.playedClips=[];
        window.Audio=class {
          constructor(src){this.src=src;this.pause=()=>{};}
          play(){window.playedClips.push(this.src);return Promise.resolve();}
        };
        """)
        self.page.goto('http://localhost:8080/', wait_until='networkidle')

    def tearDown(self):
        self.browser.close()
        self.playwright.stop()

    def open_lesson(self, title):
        self.page.get_by_role('button', name=re.compile(title)).click()
        self.assertEqual(self.page.get_by_test_id('lesson-title').inner_text(), title)

    def assert_lesson(self, data):
        self.open_lesson(data['title'])
        for index, phrase in enumerate(data['phrases']):
            self.assertTrue(self.page.get_by_text(phrase, exact=True).is_visible())
            self.page.get_by_role('button', name='اسمع فريدة', exact=True).click()
            self.assertIn(data['clips'][index], self.page.evaluate('playedClips.at(-1)'))
            if index < 2:
                self.page.get_by_role('button', name='الموقف الجاي', exact=True).click()
            else:
                self.page.get_by_role('button', name='يلا للسؤال', exact=True).click()
        self.page.get_by_role('button', name=f"A {data['answer']}", exact=True).click()
        self.page.get_by_role('button', name='اتأكد من إجابتي', exact=True).click()
        self.assertIn(data['completion'], self.page.evaluate('playedClips.at(-1)'))
        self.assertTrue(self.page.get_by_test_id('farida-celebration').is_visible())
        self.assertLessEqual(self.page.evaluate('document.documentElement.scrollWidth'), 394)

    def test_school_lesson(self):
        self.assert_lesson(LESSONS[0])

    def test_bus_lesson(self):
        self.assert_lesson(LESSONS[1])

    def test_classroom_lesson(self):
        self.assert_lesson(LESSONS[2])

    def test_recess_lesson(self):
        self.assert_lesson(LESSONS[3])

    def test_family_lesson(self):
        self.assert_lesson(LESSONS[4])

    def test_all_five_lessons_are_available(self):
        for data in LESSONS:
            self.assertTrue(self.page.get_by_role('button', name=re.compile(data['title'])).is_enabled())
