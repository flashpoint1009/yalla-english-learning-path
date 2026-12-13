import { beforeEach, describe, expect, mock, test } from 'bun:test';
let native = true;
let permission = 'granted';
const schedule = mock(async (_options: unknown) => ({ notifications: [] }));
const cancel = mock(async (_options: unknown) => {});
const channel = mock(async (_options: unknown) => {});
const request = mock(async () => ({ display: permission }));
mock.module('@capacitor/core', () => ({ Capacitor: { isNativePlatform: () => native, getPlatform: () => native ? 'android' : 'web' } }));
mock.module('@capacitor/local-notifications', () => ({ LocalNotifications: {
  checkPermissions: async () => ({ display: permission }), requestPermissions: request,
  createChannel: channel, schedule, cancel, getPending: async () => ({ notifications: [{ id: 4101 }] }),
} }));
const service = await import('../src/lib/nativeNotifications');

beforeEach(() => { native = true; permission = 'granted'; schedule.mockClear(); cancel.mockClear(); channel.mockClear(); request.mockClear(); });
describe('Farida Android notifications', () => {
  test('recorded Farida sound is assigned to the Android channel and notification', async () => {
    await service.scheduleReminder('18:35');
    expect(channel.mock.calls[0][0]).toMatchObject({ id: 'farida-voice-v1', sound: 'farida_reminder.mp3', importance: 4 });
    expect(schedule.mock.calls[0][0]).toMatchObject({ notifications: [{ id: 4101, sound: 'farida_reminder.mp3', channelId: 'farida-voice-v1', schedule: { on: { hour: 18, minute: 35 } } }] });
  });
  test('denied permission never creates channel, cancels existing reminder or schedules sound', async () => {
    permission = 'denied';
    await expect(service.scheduleReminder('12:00')).rejects.toThrow();
    expect(request).toHaveBeenCalledTimes(1);
    expect(channel).toHaveBeenCalledTimes(0); expect(cancel).toHaveBeenCalledTimes(0); expect(schedule).toHaveBeenCalledTimes(0);
  });
  test('browser cannot schedule native recorded notifications', async () => {
    native = false;
    await expect(service.testReminder()).rejects.toThrow();
    expect(schedule).toHaveBeenCalledTimes(0); expect(request).toHaveBeenCalledTimes(0);
  });
  test('turn off cancels daily and pending test notification', async () => {
    await service.cancelReminder();
    expect(cancel.mock.calls[0][0]).toEqual({ notifications: [{ id: 4101 }, { id: 4102 }] });
  });
  test('test notification uses a separate ID and fires approximately ten seconds later', async () => {
    const start = Date.now(); await service.testReminder();
    const call = schedule.mock.calls[0][0] as { notifications: { id: number; schedule: { at: Date } }[] };
    expect(call.notifications[0].id).toBe(4102);
    expect(call.notifications[0].schedule.at.getTime()).toBeGreaterThanOrEqual(start + 10000);
    expect(call.notifications[0].schedule.at.getTime()).toBeLessThanOrEqual(Date.now() + 10000);
  });
  test('invalid time does not change existing notifications', async () => {
    await expect(service.scheduleReminder('25:99')).rejects.toThrow();
    expect(cancel).toHaveBeenCalledTimes(0); expect(schedule).toHaveBeenCalledTimes(0);
  });
});