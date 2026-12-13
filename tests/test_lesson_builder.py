"""Authoring persistence, publication, uploaded audio and event timing."""
import math
import struct
import tempfile
import unittest
import wave
from playwright.sync_api import sync_playwright

class LessonBuilderTests(unittest.TestCase):
    def setUp(self):
        self.p = sync_playwright().start()
        self.browser = self.p.chromium.launch(headless=True)
        self.page = self.browser.new_page(viewport={'width': 746, 'height': 674})
        self.page.add_init_script("""sessionStorage.setItem("farida-studio-unlocked","1"); window.played=[]; const NativeAudio=window.Audio;
        window.Audio=class extends NativeAudio { constructor(src){super(src);this.onplay=()=>window.played.push(src);} };""")
        self.page.goto('http://localhost:8080/builder', wait_until='networkidle')

    def tearDown(self):
        self.browser.close()
        self.p.stop()

    def test_saved_draft_is_not_published_until_requested(self):
        self.page.get_by_label('عنوان الدرس بالعربي', exact=True).fill('يوم جديد في المدرسة')
        self.page.get_by_role('button', name='حفظ المسودة', exact=True).click()
        self.page.get_by_text('اتحفظت المسودة على جهازك', exact=True).wait_for()
        self.page.reload(wait_until='networkidle')
        self.assertEqual(self.page.get_by_label('عنوان الدرس بالعربي', exact=True).input_value(), 'يوم جديد في المدرسة')
        self.page.get_by_role('link', name='تطبيق الطالب', exact=True).click()
        self.assertEqual(self.page.get_by_test_id('lesson-title').inner_text(), 'أول يوم في المدرسة')
        self.page.get_by_role('link', name='الاستوديو', exact=True).click()
        self.page.get_by_role('button', name='معاينة', exact=True).click()
        self.assertEqual(self.page.get_by_test_id('lesson-title').inner_text(), 'يوم جديد في المدرسة')
        self.page.get_by_role('link', name='ارجع للاستوديو').click()
        self.page.get_by_role('button', name='إظهار للطالب', exact=True).click()
        self.page.get_by_text('الدرس اتحدّث في تطبيق الطالب على جهازك', exact=True).wait_for()
        self.page.get_by_role('link', name='تطبيق الطالب', exact=True).click()
        self.assertEqual(self.page.get_by_test_id('lesson-title').inner_text(), 'يوم جديد في المدرسة')

    def test_uploaded_correct_audio_runs_only_on_correct_after_delay(self):
        self.page.get_by_role('tab', name='المحفّزات والصوت', exact=True).click()
        label='عند الإجابة الصحيحة وإتمام الدرس'
        self.page.get_by_label(label+' · المصدر', exact=True).select_option('upload')
        with tempfile.NamedTemporaryFile(suffix='.wav') as audio:
            with wave.open(audio.name, 'wb') as wav:
                wav.setnchannels(1); wav.setsampwidth(2); wav.setframerate(22050)
                wav.writeframes(b''.join(struct.pack('<h', int(4000*math.sin(2*math.pi*440*i/22050))) for i in range(11025)))
            self.page.get_by_label(label+' · رفع ملف', exact=True).set_input_files(audio.name)
        self.page.get_by_label(label+' · التأخير', exact=True).fill('1')
        self.page.get_by_role('button', name='إظهار للطالب', exact=True).click()
        self.page.get_by_text('الدرس اتحدّث في تطبيق الطالب على جهازك', exact=True).wait_for()
        self.page.get_by_role('link', name='تطبيق الطالب', exact=True).click()
        self.page.get_by_role('button', name='سؤال الدرس', exact=True).click()
        self.page.get_by_role('button', name='B Good night!', exact=True).click()
        self.page.get_by_role('button', name='اتأكد من إجابتي', exact=True).click()
        self.page.wait_for_function('played.some(s=>s.includes("try_again"))')
        self.assertFalse(self.page.evaluate('played.some(s=>s.startsWith("data:audio"))'))
        self.page.get_by_role('button', name='نجرب تاني', exact=True).click()
        self.page.get_by_role('button', name="A I'm fine, thank you!", exact=True).click()
        self.page.get_by_role('button', name='اتأكد من إجابتي', exact=True).click()
        self.assertFalse(self.page.evaluate('played.some(s=>s.startsWith("data:audio"))'))
        self.page.wait_for_function('played.some(s=>s.startsWith("data:audio/wav;base64,"))')
        self.assertTrue(self.page.get_by_test_id('farida-celebration').is_visible())

    def test_new_incomplete_lesson_cannot_be_published(self):
        self.page.get_by_role('button', name='درس جديد', exact=True).click()
        self.page.get_by_role('button', name='إظهار للطالب', exact=True).click()
        self.page.get_by_text('كمّل الجملة والشرح باللغتين في كل موقف', exact=True).wait_for()
        self.assertTrue(self.page.get_by_text('1 مواقف · مسودة', exact=True).is_visible())

    def test_reordering_moves_audio_binding_with_moment(self):
        self.page.get_by_role('tab', name='المواقف والجمل', exact=True).click()
        self.page.get_by_label('عند دخول الموقف 1 · المقطع', exact=True).select_option('perfect')
        self.page.get_by_role('button', name='تأخير الموقف 1', exact=True).click()
        self.assertEqual(self.page.get_by_label('الجملة الإنجليزية · 2', exact=True).input_value(), 'Good morning!')
        self.assertEqual(self.page.get_by_label('عند دخول الموقف 2 · المقطع', exact=True).input_value(), 'perfect')

    def test_unfinished_audio_upload_survives_draft_reload(self):
        label = 'عند بداية الدرس · المصدر'
        self.page.get_by_label(label, exact=True).select_option('upload')
        self.page.get_by_role('button', name='حفظ المسودة', exact=True).click()
        self.page.get_by_text('اتحفظت المسودة على جهازك', exact=True).wait_for()
        self.page.reload(wait_until='networkidle')
        self.assertEqual(self.page.get_by_label(label, exact=True).input_value(), 'upload')
        self.page.get_by_role('button', name='إظهار للطالب', exact=True).click()
        self.page.get_by_text('ارفع التسجيل لكل صوت مرفوع قبل إظهار الدرس', exact=True).wait_for()
