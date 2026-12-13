import { useCallback, useEffect, useState } from "react";
import { Apple, ArrowLeft, ArrowRight, BookOpen, Bus, Check, CheckCircle2, ChevronLeft, ChevronRight, Clock3, HelpCircle, Globe, IceCreamCone, MessageCircle, Pencil, Sparkles, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import farida from "@/assets/farida-welcome.png.asset.json";
import { assetUrl } from "@/lib/assetUrl";
import sceneSchool from "@/assets/scene_school.jpg.asset.json";
import sceneBus from "@/assets/scene_bus.jpg.asset.json";
import sceneClass from "@/assets/scene_class.jpg.asset.json";
import sceneRecess from "@/assets/scene_recess.jpg.asset.json";
import sceneFamily from "@/assets/scene_family.jpg.asset.json";
const sceneImages = [sceneSchool, sceneBus, sceneClass, sceneRecess, sceneFamily];
import FaridaCelebration from "@/components/FaridaCelebration";
import LessonAudio, { SentenceListenButton, VoiceSettingsRow, useLessonVoice } from "@/components/LessonAudio";
import FaridaReminders from "@/components/FaridaReminders";
import { useStudio } from "@/lib/studioStore";
import { eventRule, playRule, stopStudioAudio, type StudioLesson } from "@/lib/studioModel";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

type Lang = "ar" | "en";
const copy = {
  ar: { brand: "فريدة", tag: "إنجليزي بروح مصرية", learn: "رحلتي", practice: "تدريب", hello: "أهلاً بيك في عالم فريدة", title: "فريدة", headline: "الإنجليزي أحلى لما نتعلمه سوا!", intro: "هاي! أنا فريدة. هنحكي، ونجرب، ونغلط عادي… لحد ما تتكلم إنجليزي بثقة.", start: "يلا نبدأ سوا", small: "٥ دقايق ليك، تفرق في يومك", speech: "جاهز؟ أنا معاك!", journey: "كل خطوة، حكاية جديدة", journeySub: "الوحدة الأولى", unit: "٥ مواقف من يوم فريدة", duration: "٥ دقايق", statuses: ["ابدأ هنا", "ركبنا الباص", "الحصة بدأت", "يلا نلعب", "خروجة حلوة"], lesson: "فريدة بتقولك", sample: "درس تفاعلي", introButton: "مقدمة فريدة", listenFarida: "اسمع فريدة", next: "الموقف الجاي", toQuiz: "يلا للسؤال", skip: "سؤال الدرس", questionTitle: "سؤال الدرس", check: "اتأكد من إجابتي", right: "عاش! إجابة صح", wrong: "ولا يهمك، نجرب تاني!", again: "نجرب تاني", nextLesson: "الدرس الجاي", hearAnswer: "اسمع الإجابة بصوت فريدة", moment: "موقف", of: "من", note: "فريدة بتقولك", noteBody: "مش لازم تكون مثالي. كل كلمة بتجربها، بتقرّبك خطوة.", bottom: "خطوة صغيرة النهارده، ثقة أكبر بكرة.", daily: "على مهلك", dailyBody: "٥ دقايق كل يوم", dialect: "بالمصري", dialectBody: "شرح قريب منك", real: "من حياتك", realBody: "مواقف مش حفظ", footer: "بنتعلم سوا، كلمة بكلمة", finished: "خلّصت الدروس الخمسة! برافو عليك" },
  en: { brand: "Farida", tag: "English with an Egyptian soul", learn: "My journey", practice: "Practice", hello: "Welcome to Farida’s world", title: "Farida", headline: "English is better together!", intro: "Hi! I’m Farida. We’ll chat, try, and make mistakes… until you speak English with confidence.", start: "Let’s start together", small: "Five minutes for a brighter day", speech: "Ready? I’m with you!", journey: "Every step, a new story", journeySub: "Unit one", unit: "Five scenes from Farida’s day", duration: "5 minutes", statuses: ["Start here", "Hop on the bus", "Class begins", "Let’s play", "A family outing"], lesson: "Farida says", sample: "Interactive lesson", introButton: "Farida’s introduction", listenFarida: "Hear Farida", next: "Next moment", toQuiz: "Try the question", skip: "Lesson question", questionTitle: "Lesson question", check: "Check my answer", right: "Great! That’s correct", wrong: "No worries, let’s try again!", again: "Try again", nextLesson: "Next lesson", hearAnswer: "Hear the answer from Farida", moment: "Moment", of: "of", note: "A word from Farida", noteBody: "You don’t have to be perfect. Every word you try takes you a step closer.", bottom: "A small step today. More confidence tomorrow.", daily: "At your pace", dailyBody: "Five minutes a day", dialect: "In Egyptian", dialectBody: "A familiar explanation", real: "From your life", realBody: "Real scenes, not drills", footer: "Learning together, word by word", finished: "You finished all five lessons! Well done" },
};
const sceneIcons = [BookOpen, Bus, Pencil, Apple, IceCreamCone];
const tileThemes = [
  "border-primary/25 bg-muted text-primary hover:bg-primary/15",
  "border-secondary/30 bg-peach text-peach-foreground hover:bg-secondary/15",
  "border-sky-foreground/25 bg-sky text-sky-foreground hover:bg-sky/70",
  "border-lilac-foreground/25 bg-lilac text-lilac-foreground hover:bg-lilac/70",
  "border-accent bg-accent/30 text-foreground hover:bg-accent/45",
];

export default function Index() {
  const { data, ready } = useStudio();
  const [params] = useSearchParams();
  const previewId = params.get("preview");
  const previewLesson = data.lessons.find(l => l.id === previewId);
  const lessons = previewLesson ? [previewLesson] : (data.live ?? data.lessons.filter(l => l.published));
  const [lang, setLang] = useState<Lang>("ar");
  const [lessonIndex, setLessonIndex] = useState(0);
  const [momentIndex, setMomentIndex] = useState(0);
  const [stage, setStage] = useState<"moments" | "quiz">("moments");
  const [pick, setPick] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [faridaPlaying, setFaridaPlaying] = useState(false);
  const closeCelebration = useCallback(() => setCelebrating(false), []);
  const t = copy[lang];
  const ar = lang === "ar";
  const lesson = lessons[lessonIndex] ?? lessons[0] ?? data.lessons[0];
  const moment = lesson.moments[momentIndex] ?? lesson.moments[0];
  const voice = useLessonVoice(moment.phrase);
  useEffect(() => () => stopStudioAudio(), []);
  useEffect(() => setFaridaPlaying(false), [momentIndex, lessonIndex, stage]);
  const playEvent = (item: StudioLesson, event: string, fallback: Parameters<typeof eventRule>[2], text: string, manual = false, automatic = true, ended?: () => void) => playRule(eventRule(item, event, fallback, automatic), text, manual, () => toast.error(ar ? "الصوت مش متاح دلوقتي" : "Audio unavailable"), ended);
  const Arrow = ar ? ArrowLeft : ArrowRight;
  const Chevron = ar ? ChevronLeft : ChevronRight;
  const goLesson = () => document.getElementById("scene")?.scrollIntoView({ behavior: "smooth", block: "start" });
  const resetAnswer = () => { stopStudioAudio(); setPick(null); setChecked(false); setCelebrating(false); };
  const selectLesson = (index: number, scroll = true) => {
    setLessonIndex(index); setMomentIndex(0); setStage("moments"); resetAnswer();
    const item = lessons[index];
    playEvent(item, "intro", item.introClip, item.title.en, false, true, () => {
      if (item.audio["moment:0"]?.automatic) playEvent(item, "moment:0", item.moments[0].clip, item.moments[0].phrase);
    });
    if (scroll) goLesson();
  };
  const goQuiz = () => {
    setStage("quiz"); resetAnswer();
    playEvent(lesson, "quiz", lesson.question.questionClip ?? "welcome", lesson.question.english, false, Boolean(lesson.question.questionClip));
  };
  const nextMoment = () => {
    if (momentIndex < lesson.moments.length - 1) {
      const next = momentIndex + 1;
      setMomentIndex(next); playEvent(lesson, `moment:${next}`, lesson.moments[next].clip, lesson.moments[next].phrase);
    } else goQuiz();
  };
  const checkAnswer = () => {
    if (checked) { resetAnswer(); return; }
    setChecked(true);
    const correct = pick === lesson.question.answer;
    setCelebrating(correct);
    playEvent(lesson, correct ? "correct" : "wrong", correct ? lesson.completionClip : "tryAgain", correct ? lesson.question.explanation.en : "Try again!");
  };

  if (!ready) return <div dir="rtl" className="p-10">بنفتح الدروس…</div>;
  if (!lessons.length) return <div dir="rtl" className="space-y-4 p-10"><h1 className="text-xl">مفيش دروس ظاهرة للطالب لسه</h1><Button asChild><Link to="/builder">افتح الاستوديو</Link></Button></div>;

  return (
    <div dir={ar ? "rtl" : "ltr"} className={cn("min-h-screen", !ar && "font-latin")}>
      {previewLesson && <div className="flex flex-wrap items-center justify-between gap-2 bg-accent px-5 py-3 text-sm"><span>معاينة المسودة · {previewLesson.title.ar}</span><Button variant="outline" size="sm" asChild><Link to="/builder">ارجع للاستوديو</Link></Button></div>}
      <header className="border-b bg-card">
        <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
          <a href="#" className="flex items-center gap-2.5" aria-label={t.brand}>
                        <span className={cn("text-4xl leading-none text-primary", ar ? "brand" : "font-bold text-3xl")}>{t.brand}</span>
            <span className="ms-3 hidden text-xs text-muted-foreground md:block">{t.tag}</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm sm:flex">
            <a href="#journey" className="flex items-center gap-2 font-semibold text-primary"><BookOpen size={17} />{t.learn}</a>
            <a href="#scene" className="text-muted-foreground">{t.practice}</a>
          </nav>
          <div className="flex items-center gap-1"><FaridaReminders arabic={ar} /><Button variant="ghost" size="sm" asChild><Link to="/builder"><Pencil size={15} /><span className="hidden min-[400px]:inline">{ar ? "الاستوديو" : "Studio"}</span><span className="sr-only min-[400px]:hidden">{ar ? "الاستوديو" : "Studio"}</span></Link></Button><Button variant="outline" size="sm" onClick={() => setLang(ar ? "en" : "ar")} className="gap-2 border-border bg-card"><Globe size={15} />{ar ? "English" : "عربي"}</Button></div>
        </div>
      </header>

      <main>
        <section className="farida-hero relative overflow-hidden">
          <div className="relative mx-auto grid max-w-6xl items-center px-6 pt-5 sm:grid-cols-[1.2fr_1fr] sm:px-8 sm:py-4">
            <div className="relative z-10 max-w-xl pb-2 sm:py-4">
              <p className="mb-3 flex items-center gap-2 text-xs text-hero-foreground/80"><Sparkles size={15} className="text-accent" />{t.hello}</p>
              <h1 className={cn("mb-0 text-5xl sm:text-6xl leading-none text-hero-foreground md:text-7xl", ar ? "brand" : "font-bold")}>{t.title}<span className="text-accent">.</span></h1>
              <h2 className="mt-2 text-xl font-semibold leading-relaxed sm:text-2xl md:text-3xl">{t.headline}</h2>
              <p className="mt-2 max-w-md text-xs leading-6 sm:text-sm sm:leading-7 text-hero-foreground/80 md:text-base">{t.intro}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Button variant="secondary" size="lg" onClick={() => selectLesson(0)} className="h-12 px-6 font-semibold">{t.start}<Arrow size={18} /></Button>
                <span className="flex items-center gap-1.5 text-xs text-hero-foreground/75"><Clock3 size={14} />{t.small}</span>
              </div>
            </div>
            <div className="relative mx-auto h-[310px] w-full max-w-[460px] sm:h-[440px] md:h-[480px]">
              <img src={assetUrl(farida.url)} alt={ar ? "فريدة، بنوتة مصرية كرتونية بتلوح بإيدها" : "Farida, a cheerful Egyptian cartoon girl waving"} className="farida-character absolute inset-x-0 bottom-0 mx-auto h-full w-full object-contain" />
              <div className="absolute end-0 top-12 rotate-3 rounded-lg bg-card px-3 py-2 text-xs font-semibold text-primary shadow-sm sm:top-14">{t.speech}<span className="ms-1">✌️</span></div>
              <div dir="ltr" className="absolute start-0 bottom-12 -rotate-6 rounded-lg border border-hero-foreground/25 bg-hero px-3 py-2 font-latin text-sm text-accent sm:bottom-20">Hello, world! ✨</div>
            </div>
          </div>
        </section>

        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 border-b px-6 py-4 sm:px-8 sm:py-5">
          {[[Clock3, t.daily, t.dailyBody], [MessageCircle, t.dialect, t.dialectBody], [BookOpen, t.real, t.realBody]].map(([Icon, label, subtitle], i) => {
            const FeatureIcon = Icon as typeof Clock3;
            return <div key={i} className="flex items-center gap-2 sm:gap-3"><FeatureIcon size={20} className={i === 1 ? "text-secondary" : "text-primary"} /><div><p className="text-xs font-semibold sm:text-sm">{label as string}</p><p className="mt-1 hidden text-xs text-muted-foreground sm:block">{subtitle as string}</p></div></div>;
          })}
        </div>

        <div className="bg-primary/5">
          <section id="journey" className="mx-auto max-w-6xl scroll-mt-6 px-5 py-7 md:px-8 md:py-9">
            <div className="mb-5 flex items-end justify-between gap-3"><div><p className="mb-2 text-xs font-semibold text-primary">{t.journeySub} · A1</p><h2 className="text-xl font-semibold sm:text-2xl">{t.journey}</h2></div><span className="hidden text-xs text-muted-foreground sm:block">{lessons.length === 5 ? t.unit : ar ? `${lessons.length} مواقف من يوم فريدة` : `${lessons.length} scenes from Farida’s day`}</span></div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
              {lessons.map((item, i) => {
                const Icon = sceneIcons[i % sceneIcons.length];
                const selected = lessonIndex === i;
                return <Button key={item.id} variant="outline" onClick={() => selectLesson(i)} aria-pressed={selected} aria-label={`${item.title[lang]} · ${t.statuses[i] ?? item.subtitle[lang]}`} className={cn("h-auto min-w-0 flex-col items-start gap-2 overflow-hidden whitespace-normal rounded-2xl border p-0 pb-3 text-start", tileThemes[i % tileThemes.length], selected && "ring-2 ring-primary")}><span className="relative block aspect-[4/3] w-full overflow-hidden bg-muted"><img src={assetUrl(sceneImages[i % sceneImages.length].url)} alt="" loading="lazy" className="h-full w-full object-cover" /><span className="absolute start-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-card/90"><Icon size={15} strokeWidth={1.8} /></span></span><span className="px-3 text-sm font-semibold leading-5">{item.title[lang]}</span><span className="text-sm font-semibold leading-5">{item.title[lang]}</span><span className="px-3 text-xs font-medium opacity-75">{t.statuses[i] ?? item.subtitle[lang]}</span></Button>;
              })}
            </div>
          </section>

          <section id="scene" className="mx-auto grid max-w-6xl scroll-mt-6 gap-6 px-5 pb-12 md:grid-cols-[1.6fr_1fr] md:px-8">
            <div className="lesson-card overflow-hidden rounded-[28px] border-2 border-primary/15 bg-card">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-muted px-5 py-5 sm:px-7">
                <div className="flex items-center gap-3"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground"><BookOpen size={25} /></span><div><p className="mb-1 text-xs text-primary">{t.sample} · {lessonIndex + 1}/{lessons.length}</p><h2 data-testid="lesson-title" className="text-lg font-semibold">{lesson.title[lang]}</h2></div></div>
                <Button variant="outline" size="sm" onClick={() => playEvent(lesson, "intro", lesson.introClip, lesson.title.en, true)} className="rounded-full bg-card text-primary"><Volume2 size={15} />{t.introButton}</Button>
              </div>
              <div className="px-5 py-6 sm:px-7">
                {stage === "quiz" && <div className="mb-5 flex items-center gap-2" aria-label={`${lesson.moments.length + 1} ${t.of} ${lesson.moments.length + 1}`}>
                  {[...lesson.moments, null].map((_, i) => <span key={i} className="h-2 flex-1 rounded-full bg-primary" />)}
                </div>}

                {stage === "moments" ? <>
                  <div className="flex h-14 items-center justify-between gap-3">
                    <button type="button" onClick={() => document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" })} aria-label={t.learn} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] border border-lesson-line bg-lesson-soft text-lesson-chip focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{ar ? <ArrowRight size={18} /> : <ArrowLeft size={18} />}</button>
                    <div className="flex flex-col items-center" aria-label={`${momentIndex + 1} ${t.of} ${lesson.moments.length + 1}`}>
                      <div className="flex gap-[5px]">{lesson.moments.map((_, i) => <span key={i} className={cn("h-[5px] w-[34px] rounded-full", i <= momentIndex ? "bg-secondary" : "bg-lesson-line")} />)}</div>
                      <p className="mt-[7px] text-[10.5px] font-bold text-lesson-muted">{t.moment} {momentIndex + 1} {t.of} {lesson.moments.length}</p>
                    </div>
                    <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border-[1.5px] border-lesson-cream-line bg-lesson-cream"><img src={assetUrl(farida.url)} alt="" className="h-full w-full object-cover object-top" /></div>
                  </div>
                  <p className="mb-[18px] mt-3.5 text-[15.5px] font-semibold leading-[1.72] text-lesson-muted">{ar ? moment.arabic : moment.english}</p>
                  <div className="sentence-card relative flex min-h-[262px] flex-col items-center justify-center rounded-[28px] border border-lesson-cream-line p-5 pb-16">
                    <span className="absolute start-5 top-4 text-[9.5px] font-extrabold text-lesson-caption">{ar ? "الجملة" : "Sentence"}</span>
                    <p dir="ltr" style={{ unicodeBidi: "isolate" }} className="text-center font-latin text-[32px] font-extrabold leading-tight tracking-[-0.7px] text-lesson-ink min-[390px]:text-[40px]">{moment.phrase}</p>
                    <div className="absolute inset-x-0 bottom-[22px] flex justify-center"><SentenceListenButton voice={voice} arabic={ar} /></div>
                  </div>
                  <button type="button" onClick={() => { setFaridaPlaying(true); playEvent(lesson, `moment:${momentIndex}`, moment.clip, moment.phrase, true, true, () => setFaridaPlaying(false)); window.setTimeout(() => setFaridaPlaying(false), 8000); }} className={cn("farida-listen mt-4 flex h-[60px] w-full items-center justify-center gap-[11px] rounded-[20px] text-[18.5px] font-extrabold text-secondary-foreground transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[.985]", faridaPlaying && "is-playing")}>
                    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" className="fill-current"><rect className="wave-bar" x="4" y="8" width="3" height="8" rx="1.5" /><rect className="wave-bar" x="10.5" y="4" width="3" height="16" rx="1.5" /><rect className="wave-bar" x="17" y="7" width="3" height="10" rx="1.5" /></svg>{t.listenFarida}
                  </button>
                  <VoiceSettingsRow voice={voice} arabic={ar} />
                  <div className="lesson-bottom -mx-5 mt-6 rounded-t-[26px] bg-card px-5 pb-3 pt-[18px] sm:-mx-7 sm:px-7">
                    <button type="button" onClick={nextMoment} className="flex h-14 w-full items-center justify-center gap-2 rounded-[18px] border border-lesson-next-line bg-lesson-next text-[17px] font-extrabold text-lesson-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{momentIndex < lesson.moments.length - 1 ? t.next : t.toQuiz}<Arrow size={18} /></button>
                    <button type="button" onClick={goQuiz} className="mt-1 flex h-[42px] min-h-[48px] w-full items-center justify-center gap-1.5 text-sm font-bold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><HelpCircle size={15} className="opacity-55" />{t.skip}</button>
                    <div className="mt-1 flex justify-center gap-1.5">{lesson.moments.map((_, i) => <span key={i} className={cn("h-1.5 rounded-full", i === momentIndex ? "w-5 bg-primary" : "w-1.5 bg-lesson-line")} />)}</div>
                  </div>
                </> : <>
                  <div className="flex items-center gap-3"><div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-peach"><img src={assetUrl(farida.url)} alt="" className="absolute -top-1 left-1/2 w-[85px] max-w-none -translate-x-1/2" /></div><div><p className="text-xs text-primary">{t.questionTitle}</p><h3 className="mt-1 text-lg font-semibold leading-7">{ar ? lesson.question.arabic : lesson.question.english}</h3></div></div>
                  <div className="question-bubble relative my-5 rounded-[22px] border border-accent/60 bg-accent/20 px-5 py-5 text-center"><p className="text-lg font-semibold">{ar ? "اختار الإجابة الصح" : "Choose the correct answer"}</p></div>
                  {(lesson.question.questionClip || lesson.audio.quiz) && <Button variant="secondary" onClick={() => playEvent(lesson, "quiz", lesson.question.questionClip ?? "welcome", lesson.question.english, true)} className="mb-4 w-full rounded-full"><Volume2 size={17} />{t.listenFarida}</Button>}
                  <LessonAudio arabic={ar} text={lesson.question.choices[lesson.question.answer]} />
                  <div className="grid gap-2.5 sm:grid-cols-2" dir="ltr">
                    {lesson.question.choices.map((choice, i) => <Button key={choice} variant="outline" disabled={checked} onClick={() => setPick(i)} aria-pressed={pick === i} className={cn("min-h-14 h-auto justify-start gap-3 whitespace-normal rounded-2xl border-2 border-border bg-background px-3 py-3 text-start font-latin text-sm disabled:opacity-100", pick === i && "border-primary bg-primary/5 text-primary ring-1 ring-primary", checked && i === lesson.question.answer && "border-success bg-success-soft text-success", checked && pick === i && i !== lesson.question.answer && "border-destructive text-destructive")}><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current/20 bg-card text-xs">{checked && i === lesson.question.answer ? <Check size={14} /> : String.fromCharCode(65 + i)}</span>{choice}</Button>)}
                  </div>
                  {checked && <div role="status" className={cn("mt-5 rounded-md p-4 text-sm", pick === lesson.question.answer ? "bg-success-soft text-success" : "bg-secondary/10 text-foreground")}><p className="flex items-center gap-2 font-semibold"><CheckCircle2 size={18} />{pick === lesson.question.answer ? t.right : t.wrong}</p>{pick !== lesson.question.answer && <p dir="ltr" className="mt-2 font-latin">{lesson.question.choices[lesson.question.answer]}</p>}<p className="mt-2 leading-6">{lesson.question.explanation[lang]}</p><div className="mt-3 flex flex-wrap gap-2"><Button variant="outline" size="sm" onClick={() => playEvent(lesson, "answer", lesson.question.answerClip, lesson.question.choices[lesson.question.answer], true)} className="rounded-full bg-card"><Volume2 size={14} />{t.hearAnswer}</Button>{pick === lesson.question.answer && lessonIndex < lessons.length - 1 && <Button size="sm" onClick={() => selectLesson(lessonIndex + 1)} className="rounded-full">{t.nextLesson}<Arrow size={14} /></Button>}{pick === lesson.question.answer && lessonIndex === lessons.length - 1 && <span className="text-xs font-semibold">{lessons.length === 5 ? t.finished : ar ? "خلّصت كل الدروس! برافو عليك" : "You finished all the lessons! Well done"}</span>}</div></div>}
                  <div className="mt-5 flex justify-end"><Button disabled={pick === null} onClick={checkAnswer} className="h-12 w-full rounded-full px-6 sm:w-auto">{checked ? t.again : t.check}{checked ? <Arrow size={16} /> : <Check size={16} />}</Button></div>
                </>}
              </div>
            </div>
            <aside className="flex flex-col justify-center border-t-2 border-accent py-6 md:px-5">
              <div className="flex items-center gap-3"><div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-accent/35"><img src={assetUrl(farida.url)} alt="" className="absolute -top-1 left-1/2 w-[140px] max-w-none -translate-x-1/2" /></div><div><p className="text-xs text-muted-foreground">{t.note}</p><h2 className="mt-1 text-xl font-semibold">{t.bottom}</h2></div></div>
              <blockquote className="mt-5 border-s-2 border-secondary ps-4 text-base leading-8 text-muted-foreground">“{t.noteBody}”</blockquote>
              <p className="mt-4 text-sm font-semibold text-primary">{lesson.subtitle[lang]}</p>
              <div className="mt-6 flex items-center gap-2 text-xs text-primary"><Sparkles size={15} />{t.footer}<span className="text-secondary">♥</span></div>
            </aside>
          </section>
        </div>
      </main>
      <FaridaCelebration visible={celebrating} arabic={ar} onClose={closeCelebration} />
      <footer className="border-t px-5 py-5 text-center text-xs text-muted-foreground">{t.brand} · {t.tag}</footer>
    </div>
  );
}
