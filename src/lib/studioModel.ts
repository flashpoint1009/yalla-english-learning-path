import { z } from "zod";
import { faridaClips, type FaridaClip, stopFarida } from "@/lib/faridaVoice";
import { lessons, type Lesson } from "@/lib/lessons";

export const clipLabels: Record<string, string> = {
  welcome: "ترحيب فريدة", correct: "إجابة ممتازة", wrong: "ولا يهمك", oneCoffee: "One coffee, please!",
  goodMorning: "Good morning!", myName: "My name is Farida", niceToMeet: "Nice to meet you!",
  sitHere: "Can I sit here?", busThanks: "شكرًا في الباص", seeYou: "See you tomorrow!",
  greatJob: "برافو يا بطل", tryAgain: "ولا يهمك يا بطل — نجرب تاني", perfect: "Perfect!",
};
lessons.forEach(lesson => {
  clipLabels[lesson.introClip] = `${lesson.title.ar} — المقدمة`;
  clipLabels[lesson.completionClip] = `${lesson.title.ar} — التشجيع الختامي`;
  if (lesson.question.questionClip) clipLabels[lesson.question.questionClip] = `${lesson.title.ar} — السؤال`;
  lesson.moments.forEach(moment => { clipLabels[moment.clip] = moment.phrase; });
});
const audio = z.object({ source: z.enum(["recording", "upload", "device", "none"]), clip: z.string(), url: z.string(), name: z.string(), automatic: z.boolean(), delay: z.number().min(0).max(30), voice: z.string().optional() });
export type AudioRule = z.infer<typeof audio>;
const bilingual = z.object({ ar: z.string(), en: z.string() });
const clip = z.string().refine(value => value in faridaClips, "مقطع غير موجود");
const lessonSchema = z.object({
  id: z.string().min(1), title: bilingual, subtitle: bilingual, introClip: clip,
  moments: z.array(z.object({ arabic: z.string(), english: z.string(), phrase: z.string(), clip } )).min(1),
  question: z.object({ arabic: z.string(), english: z.string(), choices: z.array(z.string()).min(2), answer: z.number().int().min(0), explanation: bilingual, questionClip: clip.optional(), answerClip: clip }),
  completionClip: clip, audio: z.record(audio), published: z.boolean(),
});
export const studioSchema = z.object({ version: z.literal(1), lessons: z.array(lessonSchema).min(1), live: z.array(lessonSchema).optional() }).superRefine((data, ctx) => {
  const ids = new Set<string>();
  [...data.lessons, ...(data.live ?? [])].forEach((lesson, i) => {
    if (i < data.lessons.length && ids.has(lesson.id)) ctx.addIssue({ code: "custom", message: "معرّف درس مكرر", path: ["lessons", i] });
    ids.add(lesson.id);
    if (lesson.question.answer >= lesson.question.choices.length) ctx.addIssue({ code: "custom", message: "الإجابة خارج الاختيارات", path: ["lessons", i] });
    Object.values(lesson.audio).forEach(rule => {
      if (rule.source === "recording" && !(rule.clip in faridaClips)) ctx.addIssue({ code: "custom", message: "مقطع غير موجود" });
      if (rule.source === "upload" && rule.url && !/^data:audio\/[a-zA-Z0-9.+-]+;base64,[a-zA-Z0-9+/=]+$/.test(rule.url)) ctx.addIssue({ code: "custom", message: "ملف صوت غير صالح" });
    });
  });
});
export type StudioLesson = Lesson & { audio: Record<string, AudioRule>; published: boolean };
export type StudioData = { version: 1; lessons: StudioLesson[]; live?: StudioLesson[] };
export const initialStudio = (): StudioData => { const seed = lessons.map(lesson => ({ ...structuredClone(lesson), audio: {}, published: true })); return { version: 1, lessons: seed, live: structuredClone(seed) }; };
export function defaultRule(clip: FaridaClip = "welcome", automatic = true): AudioRule {
  return { source: "recording", clip, url: "", name: "", automatic, delay: 0 };
}
export function validateLesson(lesson: StudioLesson) {
  if (!lesson.title.ar.trim() || !lesson.title.en.trim()) return "اكتب عنوان الدرس بالعربي والإنجليزي";
  if (lesson.moments.some(m => !m.phrase.trim() || !m.arabic.trim() || !m.english.trim())) return "كمّل الجملة والشرح باللغتين في كل موقف";
  if (!lesson.question.arabic.trim() || !lesson.question.english.trim() || lesson.question.choices.some(c => !c.trim())) return "كمّل السؤال والاختيارات";
  if (!lesson.question.explanation.ar.trim() || !lesson.question.explanation.en.trim()) return "كمّل شرح الإجابة باللغتين";
  if (Object.values(lesson.audio).some(rule => rule.source === "upload" && !rule.url)) return "ارفع التسجيل لكل صوت مرفوع قبل إظهار الدرس";
  if (Object.values(lesson.audio).some(rule => rule.source === "device" && !rule.voice)) return "اختار صوت الجهاز قبل إظهار الدرس";
  const result = studioSchema.safeParse({ version: 1, lessons: [lesson] });
  return result.success ? null : result.error.issues[0]?.message ?? "راجع بيانات الدرس";
}
let timer: ReturnType<typeof setTimeout> | undefined;
let playing: HTMLAudioElement | undefined;
export function stopStudioAudio() {
  clearTimeout(timer); playing?.pause(); stopFarida();
  if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
}
export function playRule(rule: AudioRule, text: string, manual = false, onError?: () => void, onEnded?: () => void) {
  stopStudioAudio();
  if (rule.source === "none" || (!manual && !rule.automatic)) return;
  const start = () => {
    if (rule.source === "device") {
      const voice = window.speechSynthesis?.getVoices().find(v => v.voiceURI === rule.voice);
      if (!voice) { onError?.(); return; }
      const utterance = new SpeechSynthesisUtterance(text); utterance.voice = voice; utterance.lang = voice.lang; utterance.onend = () => onEnded?.();
      speechSynthesis.speak(utterance); return;
    }
    const url = rule.source === "upload" ? rule.url : faridaClips[rule.clip as FaridaClip];
    if (!url) { onError?.(); return; }
    playing = new Audio(url); playing.onended = () => onEnded?.(); playing.play().catch(() => onError?.());
  };
  if (manual || rule.delay === 0) start();
  else timer = setTimeout(start, rule.delay * 1000);
}
export function eventRule(lesson: StudioLesson, event: string, fallback: FaridaClip, automatic = true) {
  return lesson.audio[event] ?? defaultRule(fallback, automatic);
}
