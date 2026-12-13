import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';

export const REMINDER_ID = 4101;
export const TEST_ID = 4102;
export const CHANNEL_ID = 'farida-voice-v1';
export const REMINDER_SOUND = 'farida_reminder.mp3';
export const isAndroidApp = () => Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';

export function parseReminderTime(time: string) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) throw new Error('اختار معاد صحيح');
  const [hour, minute] = time.split(':').map(Number);
  return { hour, minute };
}

async function prepare() {
  if (!isAndroidApp()) throw new Error('الإشعارات بصوت فريدة متاحة في تطبيق أندرويد فقط');
  let permission = await LocalNotifications.checkPermissions();
  if (permission.display !== 'granted') permission = await LocalNotifications.requestPermissions();
  if (permission.display !== 'granted') throw new Error('اسمح لفريدة بالإشعارات من إعدادات الموبايل');
  await LocalNotifications.createChannel({
    id: CHANNEL_ID, name: 'تذكير فريدة', description: 'وقت الإنجليزي بصوت فريدة',
    sound: REMINDER_SOUND, importance: 4, visibility: 1, vibration: true,
  });
}

const notification = (id: number) => ({
  id, title: 'فريدة مستنياك ✨', body: 'يلا نتعلم إنجليزي سوا! خمس دقايق ليك النهارده.',
  channelId: CHANNEL_ID, sound: REMINDER_SOUND,
});

export async function scheduleReminder(time: string) {
  const on = parseReminderTime(time);
  await prepare();
  await LocalNotifications.cancel({ notifications: [{ id: REMINDER_ID }] });
  await LocalNotifications.schedule({ notifications: [{ ...notification(REMINDER_ID), schedule: { on } }] });
}

export async function cancelReminder() {
  if (!isAndroidApp()) return;
  await LocalNotifications.cancel({ notifications: [{ id: REMINDER_ID }, { id: TEST_ID }] });
}

export async function testReminder() {
  await prepare();
  await LocalNotifications.cancel({ notifications: [{ id: TEST_ID }] });
  await LocalNotifications.schedule({ notifications: [{ ...notification(TEST_ID), schedule: { at: new Date(Date.now() + 10000) } }] });
}

export async function reminderIsActive() {
  if (!isAndroidApp()) return false;
  const permission = await LocalNotifications.checkPermissions();
  const pending = await LocalNotifications.getPending();
  return permission.display === 'granted' && pending.notifications.some(n => n.id === REMINDER_ID);
}