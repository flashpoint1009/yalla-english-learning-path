import { useEffect, useState } from 'react';
import { Bell, BellOff, Volume2 } from 'lucide-react';
import { Preferences } from '@capacitor/preferences';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { cancelReminder, isAndroidApp, reminderIsActive, scheduleReminder, testReminder } from '@/lib/nativeNotifications';
import { defaultRule, playRule, stopStudioAudio } from '@/lib/studioModel';

export default function FaridaReminders({ arabic }: { arabic: boolean }) {
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState('18:00');
  const [enabled, setEnabled] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const native = isAndroidApp();
  useEffect(() => {
    if (!open || !native) return;
    let alive = true;
    setBusy(true);
    Promise.all([Preferences.get({ key: 'farida-reminder-time' }), reminderIsActive()])
      .then(([saved, active]) => { if (alive) { setTime(saved.value ?? '18:00'); setEnabled(active); } })
      .catch(() => { if (alive) setStatus(arabic ? 'مش قادرين نقرأ إعدادات التذكير' : 'Unable to read reminder settings'); })
      .finally(() => { if (alive) setBusy(false); });
    return () => { alive = false; };
  }, [open, native, arabic]);
  useEffect(() => () => stopStudioAudio(), []);
  async function run(action: 'save' | 'stop' | 'test') {
    setBusy(true); setStatus(''); stopStudioAudio();
    try {
      if (action === 'save') {
        await scheduleReminder(time); setEnabled(true);
        await Preferences.set({ key: 'farida-reminder-time', value: time });
      } else if (action === 'stop') { await cancelReminder(); setEnabled(false); }
      else await testReminder();
      setStatus(arabic ? (action === 'save' ? 'التذكير اليومي اتفعّل' : action === 'stop' ? 'التذكير اتوقف' : 'الإشعار هيوصل بعد حوالي ١٠ ثواني') : (action === 'save' ? 'Daily reminder enabled' : action === 'stop' ? 'Reminder stopped' : 'Test scheduled in about 10 seconds'));
    } catch (error) { setStatus(error instanceof Error ? error.message : arabic ? 'التذكير ما اتفعّلش، جرّب تاني' : 'Unable to update reminder'); }
    finally { setBusy(false); }
  }
  return <Dialog open={open} onOpenChange={value => { if (!busy) { setOpen(value); stopStudioAudio(); setStatus(''); } }}>
    <DialogTrigger asChild><Button variant="ghost" size="icon" aria-label={arabic ? 'تذكير فريدة' : 'Farida reminders'} title={arabic ? 'تذكير فريدة' : 'Farida reminders'}><Bell size={19} /></Button></DialogTrigger>
    <DialogContent dir={arabic ? 'rtl' : 'ltr'} className="max-h-[85vh] w-[calc(100%-2rem)] overflow-y-auto rounded-lg">
      <DialogTitle className="text-start">{arabic ? 'تذكير فريدة' : 'Farida reminders'}</DialogTitle>
      <DialogDescription className="text-start leading-6">{native ? (arabic ? 'وقت صغير للإنجليزي كل يوم.' : 'A little time for English every day.') : (arabic ? 'الإشعارات بتسجيل فريدة متاحة في نسخة أندرويد، مش من المتصفح.' : 'Recorded notification sounds are available in the Android app, not the browser.')}</DialogDescription>
      <Button variant="outline" disabled={busy} onClick={() => playRule(defaultRule('welcome'), '', true, () => setStatus(arabic ? 'التسجيل مش متاح دلوقتي' : 'Recording unavailable'))}><Volume2 size={17} />{arabic ? 'اسمع تسجيل الإشعار' : 'Preview notification recording'}</Button>
      {native && <>
        <label htmlFor="reminder-time" className="text-sm font-medium">{arabic ? 'معاد التذكير اليومي' : 'Daily reminder time'}</label>
        <Input id="reminder-time" type="time" dir="ltr" value={time} disabled={busy} onChange={e => setTime(e.target.value)} />
        <p className="text-sm text-muted-foreground">{enabled ? (arabic ? 'التذكير مفعّل' : 'Reminder enabled') : (arabic ? 'التذكير متوقف' : 'Reminder off')}</p>
        <div className="flex flex-wrap gap-2"><Button disabled={busy || !time} onClick={() => run('save')}><Bell size={16} />{arabic ? 'احفظ وفعّل' : 'Save and enable'}</Button><Button variant="outline" disabled={busy} onClick={() => run('test')}>{arabic ? 'جرّب الإشعار' : 'Test notification'}</Button>{enabled && <Button variant="ghost" disabled={busy} onClick={() => run('stop')}><BellOff size={16} />{arabic ? 'إيقاف' : 'Turn off'}</Button>}</div>
        <p className="text-xs leading-6 text-muted-foreground">{arabic ? 'المعاد تقريبي حسب توفير البطارية. الصوت تابع لإذن الإشعارات ووضع الصامت وإعدادات قناة «تذكير فريدة» على موبايلك.' : 'Delivery may be delayed by battery saving. Sound depends on notification permission, silent mode, and the Farida channel settings.'}</p>
      </>}
      <p role="status" className="text-sm leading-6">{status}</p>
    </DialogContent>
  </Dialog>;
}