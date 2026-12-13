import unittest
from playwright.sync_api import sync_playwright

VOICES = """(() => {
const voices = [
{name:'British Alice',lang:'en-GB',voiceURI:'gb1'},
{name:'British Oliver',lang:'en-GB',voiceURI:'gb2'},
{name:'American Maya',lang:'en-US',voiceURI:'us1'},
{name:'Australian Ava',lang:'en-AU',voiceURI:'au1'}];
window.audioCalls=[];
Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>voices,
addEventListener:()=>{},removeEventListener:()=>{},cancel:()=>{},
speak:u=>window.audioCalls.push({lang:u.lang,voice:u.voice.voiceURI,text:u.text,pitch:u.pitch})}});
window.SpeechSynthesisUtterance=class { constructor(text){this.text=text;} };
})();"""

class LessonAudioTests(unittest.TestCase):
    def setUp(self):
        self.p=sync_playwright().start()
        self.browser=self.p.chromium.launch(headless=True)
        self.page=self.browser.new_page(viewport={'width':394,'height':674})

    def tearDown(self):
        self.browser.close()
        self.p.stop()

    def choose(self,label,option):
        self.page.get_by_role('combobox',name=label,exact=True).click()
        self.page.get_by_role('option',name=option,exact=True).click()

    def test_selected_voice_and_accents_reach_playback(self):
        self.page.add_init_script(VOICES)
        self.page.goto('http://localhost:8080/',wait_until='networkidle')
        self.choose('الصوت','British Oliver')
        self.page.get_by_role('button',name='اسمع الجملة',exact=True).click()
        self.assertEqual(self.page.evaluate('audioCalls.at(-1)'),{'lang':'en-GB','voice':'gb2','text':'Good morning!','pitch':1.25})
        self.choose('اللكنة','أمريكية')
        self.page.get_by_role('button',name='اسمع الجملة',exact=True).click()
        self.assertEqual(self.page.evaluate('audioCalls.at(-1).voice'),'us1')
        self.assertEqual(self.page.evaluate('audioCalls.at(-1).lang'),'en-US')
        self.choose('اللكنة','أسترالية')
        self.page.get_by_role('button',name='اسمع الجملة',exact=True).click()
        self.assertEqual(self.page.evaluate('audioCalls.at(-1).lang'),'en-AU')
        self.assertLessEqual(self.page.evaluate('document.documentElement.scrollWidth'),394)
        self.page.screenshot(path='/tmp/browser/audio-options.png')

    def test_no_voices_disables_playback(self):
        self.page.add_init_script(VOICES.replace('getVoices:()=>voices','getVoices:()=>[]'))
        self.page.goto('http://localhost:8080/',wait_until='networkidle')
        self.assertTrue(self.page.get_by_role('button',name='اسمع الجملة',exact=True).is_disabled())
        self.assertTrue(self.page.get_by_role('combobox',name='اللكنة',exact=True).is_disabled())

    def test_soft_tone_can_be_disabled_without_changing_accent(self):
        self.page.add_init_script(VOICES)
        self.page.goto('http://localhost:8080/',wait_until='networkidle')
        self.page.get_by_role('button',name='نبرة فريدة الناعمة',exact=True).click()
        self.page.get_by_role('button',name='اسمع الجملة',exact=True).click()
        self.assertEqual(self.page.evaluate('audioCalls.at(-1).pitch'),1)
        self.assertEqual(self.page.evaluate('audioCalls.at(-1).lang'),'en-GB')

    def test_sentence_audio_follows_the_current_lesson_moment(self):
        self.page.add_init_script(VOICES)
        self.page.goto('http://localhost:8080/',wait_until='networkidle')
        self.page.get_by_role('button',name='الموقف الجاي',exact=True).click()
        self.page.get_by_role('button',name='اسمع الجملة',exact=True).click()
        self.assertEqual(self.page.evaluate('audioCalls.at(-1).text'),'How are you?')

    def test_unavailable_accents_disabled(self):
        self.page.add_init_script(VOICES.replace('getVoices:()=>voices',"getVoices:()=>voices.filter(v=>v.lang==='en-GB')"))
        self.page.goto('http://localhost:8080/',wait_until='networkidle')
        self.page.get_by_role('combobox',name='اللكنة',exact=True).click()
        self.assertEqual(self.page.get_by_role('option',name='أمريكية',exact=True).get_attribute('aria-disabled'),'true')
        self.assertEqual(self.page.get_by_role('option',name='أسترالية',exact=True).get_attribute('aria-disabled'),'true')
