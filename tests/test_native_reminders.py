import unittest
from playwright.sync_api import sync_playwright

BRIDGE = """(() => {
window.androidBridge = {};
window.nativeCalls = [];
window.nativePending = [];
window.nativeSaved = {};
window.nativePermission = 'granted';
const methods = {
LocalNotifications: ['checkPermissions','requestPermissions','createChannel','schedule','cancel','getPending'],
Preferences: ['get','set']};
window.Capacitor = {
PluginHeaders: Object.entries(methods).map(([name, list]) => ({name, methods:list.map(name=>({name,rtype:'promise'}))})),
nativePromise: async (plugin, method, options={}) => {
window.nativeCalls.push({plugin,method,options});
if (method==='checkPermissions'||method==='requestPermissions') return {display:window.nativePermission};
if (method==='getPending') return {notifications:window.nativePending};
if (method==='schedule') {window.nativePending.push(...options.notifications);return {notifications:options.notifications};}
if (method==='cancel') {window.nativePending=window.nativePending.filter(n=>!options.notifications.some(x=>x.id===n.id));return {};}
if (method==='get') return {value:window.nativeSaved[options.key]??null};
if (method==='set') {window.nativeSaved[options.key]=options.value;return {};}
return {};
}};
})();"""

class NativeReminderTests(unittest.TestCase):
    def setUp(self):
        self.p = sync_playwright().start()
        self.browser = self.p.chromium.launch(headless=True)
        self.page = self.browser.new_page(viewport={'width':394,'height':674})
    def tearDown(self):
        self.browser.close(); self.p.stop()
    def test_android_schedule_reads_back_then_can_be_cancelled(self):
        self.page.add_init_script(BRIDGE)
        self.page.goto('http://localhost:8080/', wait_until='networkidle')
        self.page.get_by_role('button', name='تذكير فريدة', exact=True).click()
        self.page.get_by_label('معاد التذكير اليومي').fill('19:25')
        self.page.get_by_role('button', name='احفظ وفعّل', exact=True).click()
        self.page.wait_for_function("nativeSaved['farida-reminder-time']==='19:25'")
        self.assertEqual(self.page.evaluate('nativePending[0].schedule.on'), {'hour':19,'minute':25})
        self.assertEqual(self.page.evaluate('nativePending[0].sound'), 'farida_reminder.mp3')
        self.page.get_by_role('button', name='Close', exact=True).click()
        self.page.get_by_role('button', name='تذكير فريدة', exact=True).click()
        self.page.wait_for_function("document.getElementById('reminder-time').value==='19:25'")
        self.assertEqual(self.page.get_by_label('معاد التذكير اليومي').input_value(), '19:25')
        self.page.get_by_role('button', name='جرّب الإشعار', exact=True).click()
        self.page.wait_for_function('nativePending.some(n=>n.id===4102)')
        self.page.get_by_role('button', name='إيقاف', exact=True).click()
        self.page.wait_for_function('nativePending.length===0')
        self.assertEqual(self.page.evaluate('nativePending'), [])
    def test_permission_denial_never_schedules(self):
        self.page.add_init_script(BRIDGE + "window.nativePermission='denied';")
        self.page.goto('http://localhost:8080/', wait_until='networkidle')
        self.page.get_by_role('button', name='تذكير فريدة', exact=True).click()
        self.page.get_by_role('button', name='احفظ وفعّل', exact=True).click()
        self.page.wait_for_function("nativeCalls.some(c=>c.method==='requestPermissions')")
        self.assertEqual(self.page.evaluate("nativeCalls.filter(c=>c.method==='schedule').length"), 0)

if __name__ == '__main__': unittest.main()