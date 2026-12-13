import { useEffect, useState } from "react";
import { ChevronDown, Loader2, SlidersHorizontal, Square, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const accents = [
  { code: "en-US", ar: "أمريكية", en: "American" },
  { code: "en-GB", ar: "بريطانية", en: "British" },
  { code: "en-AU", ar: "أسترالية", en: "Australian" },
];
const norm = (lang: string) => lang.toLowerCase().replace("_", "-");

export function useLessonVoice(text: string) {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [accent, setAccentState] = useState("en-GB");
  const [voiceId, setVoiceIdState] = useState("");
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const [softTone, setSoftTone] = useState(true);
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;
  const matching = voices.filter(v => norm(v.lang) === accent.toLowerCase());
  const selected = matching.find(v => v.voiceURI === voiceId) ?? matching[0];

  useEffect(() => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    const update = () => {
      const next = synth.getVoices();
      setVoices(next);
      setAccentState(current => accents.some(a => a.code === current && next.some(v => norm(v.lang) === current.toLowerCase()))
        ? current : accents.find(a => next.some(v => norm(v.lang) === a.code.toLowerCase()))?.code ?? current);
    };
    update();
    synth.addEventListener("voiceschanged", update);
    return () => { synth.removeEventListener("voiceschanged", update); synth.cancel(); };
  }, [supported]);

  useEffect(() => { if (supported) window.speechSynthesis.cancel(); setPlaying(false); setError(false); }, [text, supported]);

  const stop = () => { if (supported) window.speechSynthesis.cancel(); setPlaying(false); setError(false); };
  const play = () => {
    if (!supported || !selected) return;
    stop();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = selected;
    utterance.lang = accent;
    utterance.rate = 0.8;
    utterance.pitch = softTone ? 1.25 : 1;
    utterance.onend = () => setPlaying(false);
    utterance.onerror = event => { setPlaying(false); if (event.error !== "canceled" && event.error !== "interrupted") setError(true); };
    setPlaying(true);
    window.speechSynthesis.speak(utterance);
  };
  return {
    voices, accent, matching, selected, playing, error, softTone, supported, play, stop,
    setAccent: (v: string) => { stop(); setAccentState(v); setVoiceIdState(""); },
    setVoiceId: (v: string) => { stop(); setVoiceIdState(v); },
    toggleTone: () => { stop(); setSoftTone(v => !v); },
  };
}
export type LessonVoice = ReturnType<typeof useLessonVoice>;

export function SentenceListenButton({ voice, arabic }: { voice: LessonVoice; arabic: boolean }) {
  return <button type="button" disabled={!voice.selected} onClick={voice.playing ? voice.stop : voice.play}
    className="inline-flex h-[34px] min-w-[48px] items-center gap-[7px] rounded-full bg-card/90 px-4 text-[12.5px] font-extrabold text-primary transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[.985] disabled:opacity-60 before:absolute before:-inset-y-2 before:inset-x-0 relative">
    {voice.playing ? <Square size={13} /> : <Volume2 size={14} />}{arabic ? (voice.playing ? "إيقاف" : "اسمع الجملة") : (voice.playing ? "Stop" : "Listen")}
  </button>;
}

const chip = "h-9 w-auto gap-1.5 rounded-full border-lesson-line bg-lesson-soft px-3 text-[12.5px] font-bold text-lesson-chip shadow-none focus:ring-2 focus:ring-ring [&>svg]:opacity-60";

export function VoiceSettingsRow({ voice, arabic }: { voice: LessonVoice; arabic: boolean }) {
  const [open, setOpen] = useState(false);
  const dir = arabic ? "rtl" : "ltr";
  const note = arabic ? "نبرة أعلى للصوت المتاح، مش تسجيل طفلة." : "A higher tone for the available voice, not a child recording.";
  return <div className="mt-5">
    <div className="flex items-end justify-between gap-2">
      <div className="min-w-0"><label id="accent-label" className="mb-1 block text-[9.5px] font-bold text-lesson-faint">{arabic ? "اللكنة" : "Accent"}</label>
        <Select value={voice.accent} onValueChange={voice.setAccent} disabled={!voice.supported || !voice.voices.length} dir={dir}>
          <SelectTrigger aria-labelledby="accent-label" className={chip}><SelectValue /></SelectTrigger>
          <SelectContent>{accents.map(a => <SelectItem key={a.code} value={a.code} disabled={!voice.voices.some(v => norm(v.lang) === a.code.toLowerCase())}>{arabic ? a.ar : a.en}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      <div className="min-w-0 flex-1"><label id="voice-label" className="mb-1 block text-[9.5px] font-bold text-lesson-faint">{arabic ? "الصوت" : "Voice"}</label>
        <Select value={voice.selected?.voiceURI ?? ""} onValueChange={voice.setVoiceId} disabled={!voice.selected} dir={dir}>
          <SelectTrigger aria-labelledby="voice-label" className={cn(chip, "w-full max-w-full [&>span]:truncate")}><Volume2 size={13} className="shrink-0" /><SelectValue placeholder={arabic ? "مفيش صوت متاح" : "No voice available"} /></SelectTrigger>
          <SelectContent>{voice.matching.map(v => <SelectItem key={v.voiceURI} value={v.voiceURI}>{v.name}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      <button type="button" onClick={() => setOpen(true)} aria-label={arabic ? "إعدادات الصوت" : "Voice settings"} className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-lesson-line bg-lesson-soft text-lesson-chip before:absolute before:-inset-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><SlidersHorizontal size={16} /></button>
    </div>
    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
      <p className="text-[10.5px] font-semibold text-lesson-muted">{arabic ? "الأصوات واللكنات حسب المتاح على جهازك." : "Voices and accents depend on your device."}</p>
      <button type="button" aria-pressed={voice.softTone} onClick={voice.toggleTone} className={cn("inline-flex h-7 items-center gap-1 rounded-full border px-2.5 text-[11px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", voice.softTone ? "border-primary/40 bg-primary/10 text-primary" : "border-lesson-line bg-lesson-soft text-lesson-chip")}><Volume2 size={12} />{arabic ? "نبرة فريدة الناعمة" : "Farida’s soft tone"}</button>
    </div>
    {(!voice.supported || !voice.selected || voice.error) && <p role="status" className="mt-2 text-xs leading-5 text-muted-foreground">{arabic ? (voice.error ? "الصوت مش شغال دلوقتي، جرّب صوت تاني." : "مفيش صوت إنجليزي مناسب متاح؛ جرّب متصفح تاني أو أضف صوت إنجليزي من إعدادات جهازك.") : (voice.error ? "Playback failed. Try another voice." : "No matching English voice is available. Try another browser or add an English voice in your device settings.")}</p>}
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="bottom" dir={dir} className="rounded-t-[26px]">
        <SheetHeader><SheetTitle className="text-start">{arabic ? "الصوت" : "Voice"}</SheetTitle></SheetHeader>
        <div className="mt-4 space-y-3 text-sm">
          <p><span className="text-lesson-muted">{arabic ? "اللكنة: " : "Accent: "}</span>{accents.find(a => a.code === voice.accent)?.[arabic ? "ar" : "en"]}</p>
          <p><span className="text-lesson-muted">{arabic ? "الصوت: " : "Voice: "}</span>{voice.selected?.name ?? (arabic ? "مفيش صوت متاح" : "No voice available")}</p>
          <p className="text-[11px] text-lesson-muted">{note}</p>
          <p className="text-[11px] text-lesson-muted">{arabic ? "الأصوات واللكنات حسب المتاح على جهازك." : "Voices and accents depend on your device."}</p>
        </div>
      </SheetContent>
    </Sheet>
  </div>;
}

export default function LessonAudio({ arabic, text }: { arabic: boolean; text: string }) {
  const voice = useLessonVoice(text);
  return <div className="mb-5 border-b pb-4">
    <VoiceSettingsRow voice={voice} arabic={arabic} />
    <div className="mt-3 flex justify-end"><Button variant="outline" size="sm" disabled={!voice.selected} onClick={voice.playing ? voice.stop : voice.play} className="text-primary">{voice.playing ? <Square size={14} /> : <Volume2 size={16} />}{arabic ? (voice.playing ? "إيقاف" : "اسمع الجملة") : (voice.playing ? "Stop" : "Listen")}</Button></div>
  </div>;
}
