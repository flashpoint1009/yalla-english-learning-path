import { useEffect, useState } from "react";
import { Volume2, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const accents = [
  { code: "en-US", ar: "أمريكية", en: "American" },
  { code: "en-GB", ar: "بريطانية", en: "British" },
  { code: "en-AU", ar: "أسترالية", en: "Australian" },
];

export default function LessonAudio({ arabic, text }: { arabic: boolean; text: string }) {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [accent, setAccent] = useState("en-GB");
  const [voiceId, setVoiceId] = useState("");
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const [softTone, setSoftTone] = useState(true);
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;
  const matching = voices.filter(v => v.lang.toLowerCase().replace("_", "-") === accent.toLowerCase());
  const selected = matching.find(v => v.voiceURI === voiceId) ?? matching[0];

  useEffect(() => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    const update = () => {
      const next = synth.getVoices();
      setVoices(next);
      setAccent(current => accents.some(a => a.code === current && next.some(v => v.lang.toLowerCase().replace("_", "-") === current.toLowerCase()))
        ? current : accents.find(a => next.some(v => v.lang.toLowerCase().replace("_", "-") === a.code.toLowerCase()))?.code ?? current);
    };
    update();
    synth.addEventListener("voiceschanged", update);
    return () => { synth.removeEventListener("voiceschanged", update); synth.cancel(); };
  }, [supported]);

  useEffect(() => {
    if (supported) window.speechSynthesis.cancel();
    setPlaying(false);
    setError(false);
  }, [text, supported]);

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

  return (
    <div className="mb-5 border-b pb-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="min-w-0"><label id="accent-label" className="mb-1.5 block text-xs text-muted-foreground">{arabic ? "اللكنة" : "Accent"}</label>
          <Select value={accent} onValueChange={value => { stop(); setAccent(value); setVoiceId(""); }} disabled={!supported || !voices.length} dir={arabic ? "rtl" : "ltr"}>
            <SelectTrigger aria-labelledby="accent-label" className="bg-card"><SelectValue /></SelectTrigger>
            <SelectContent>{accents.map(a => <SelectItem key={a.code} value={a.code} disabled={!voices.some(v => v.lang.toLowerCase().replace("_", "-") === a.code.toLowerCase())}>{arabic ? a.ar : a.en}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div className="min-w-0"><label id="voice-label" className="mb-1.5 block text-xs text-muted-foreground">{arabic ? "الصوت" : "Voice"}</label>
          <Select value={selected?.voiceURI ?? ""} onValueChange={value => { stop(); setVoiceId(value); }} disabled={!selected} dir={arabic ? "rtl" : "ltr"}>
            <SelectTrigger aria-labelledby="voice-label" className="bg-card"><SelectValue placeholder={arabic ? "مفيش صوت متاح" : "No voice available"} /></SelectTrigger>
            <SelectContent>{matching.map(v => <SelectItem key={v.voiceURI} value={v.voiceURI}>{v.name}</SelectItem>)}</SelectContent>
          </Select>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button variant={softTone ? "default" : "outline"} size="sm" aria-pressed={softTone} onClick={() => { stop(); setSoftTone(value => !value); }} className="rounded-full"><Volume2 size={14} />{arabic ? "نبرة فريدة الناعمة" : "Farida’s soft tone"}</Button>
        <span className="text-[11px] text-muted-foreground">{arabic ? "نبرة أعلى للصوت المتاح، مش تسجيل طفلة." : "A higher tone for the available voice, not a child recording."}</span>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-[11px] leading-5 text-muted-foreground">{arabic ? "الأصوات واللكنات حسب المتاح على جهازك." : "Voices and accents depend on your device."}</p>
        <Button variant="outline" size="sm" disabled={!selected} onClick={playing ? stop : play} className="shrink-0 text-primary">{playing ? <Square size={14} /> : <Volume2 size={16} />}{arabic ? (playing ? "إيقاف" : "اسمع الجملة") : (playing ? "Stop" : "Listen")}</Button>
      </div>
      {(!supported || !selected || error) && <p role="status" className="mt-2 text-xs leading-5 text-muted-foreground">{arabic ? (error ? "الصوت مش شغال دلوقتي، جرّب صوت تاني." : "مفيش صوت إنجليزي مناسب متاح؛ جرّب متصفح تاني أو أضف صوت إنجليزي من إعدادات جهازك.") : (error ? "Playback failed. Try another voice." : "No matching English voice is available. Try another browser or add an English voice in your device settings.")}</p>}
    </div>
  );
}