import { useCallback, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Check, CheckCircle2, ChevronLeft, ChevronRight, Clock3, Coffee, Globe, Headphones, LockKeyhole, MessageCircle, Sparkles, Volume2, Bus, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import farida from "@/assets/farida-welcome.png.asset.json";

import FaridaCelebration from "@/components/FaridaCelebration";
import { playFarida } from "@/lib/faridaVoice";
import LessonAudio from "@/components/LessonAudio";

type Lang = "ar" | "en";
const copy = {
  ar: { brand: "فريدة", tag: "إنجليزي بروح مصرية", learn: "رحلتي", practice: "تدريب", hello: "أهلاً بيك في عالم فريدة", title: "فريدة", headline: "الإنجليزي أحلى لما نتعلمه سوا!", intro: "هاي! أنا فريدة. هنحكي، ونجرب، ونغلط عادي… لحد ما تتكلم إنجليزي بثقة.", start: "يلا نبدأ سوا", small: "٥ دقايق ليك، تفرق في يومك", speech: "جاهز؟ أنا معاك!", journey: "كل خطوة، حكاية جديدة", journeySub: "الوحدة الأولى", unit: "إنجليزي من يومك", scene: "أول يوم في المدرسة", sceneSub: "نسلّم على صحابنا بالإنجليزي!", duration: "٥ دقايق", scenes: ["أول يوم في المدرسة", "في باص المدرسة", "مع بابا وماما", "مواقف الكبار"], statuses: ["ابدأ هنا", "موقف جديد", "قريباً", "قريباً"], lesson: "نجرب سوا؟", sample: "تجربة صغيرة", question: "تقول إزاي بالإنجليزي؟", phrase: "صباح الخير!", check: "اتأكد من إجابتي", right: "عاش! كده سلّمت على صحابك", wrong: "ولا يهمك، نجرب تاني!", explanation: "الصبح لما نشوف صحابنا بنقول Good morning. وبالليل قبل النوم بنقول Good night.", again: "نجرب تاني", listen: "اسمع الجملة", note: "فريدة بتقولك", noteBody: "مش لازم تكون مثالي. كل كلمة بتجربها، بتقرّبك خطوة.", bottom: "خطوة صغيرة النهارده، ثقة أكبر بكرة.", daily: "على مهلك", dailyBody: "٥ دقايق كل يوم", dialect: "بالمصري", dialectBody: "شرح قريب منك", real: "من حياتك", realBody: "مواقف مش حفظ", footer: "بنتعلم سوا، كلمة بكلمة" },
  en: { brand: "Farida", tag: "English with an Egyptian soul", learn: "My journey", practice: "Practice", hello: "Welcome to Farida’s world", title: "Farida", headline: "English is better together!", intro: "Hi! I’m Farida. We’ll chat, try, and make mistakes… until you speak English with confidence.", start: "Let’s start together", small: "Five minutes for a brighter day", speech: "Ready? I’m with you!", journey: "Every step, a new story", journeySub: "Unit one", unit: "Everyday English", scene: "First day of school", sceneSub: "Greet your friends in English!", duration: "5 minutes", scenes: ["First day of school", "On the school bus", "With mom and dad", "Grown-up scenes"], statuses: ["Start here", "A new scene", "Coming soon", "Coming soon"], lesson: "Shall we try?", sample: "A little practice", question: "How do you say this in English?", phrase: "صباح الخير!", check: "Check my answer", right: "Great! You greeted your friends", wrong: "No worries, let’s try again!", explanation: "Say ‘Good morning’ when you meet friends in the morning, and ‘Good night’ before bed.", again: "Try again", listen: "Listen to the sentence", note: "A word from Farida", noteBody: "You don’t have to be perfect. Every word you try takes you a step closer.", bottom: "A small step today. More confidence tomorrow.", daily: "At your pace", dailyBody: "Five minutes a day", dialect: "In Egyptian", dialectBody: "A familiar explanation", real: "From your life", realBody: "Real scenes, not drills", footer: "Learning together, word by word" },
};
const choices = ["Good morning", "Good night", "See you tomorrow", "Nice to meet you"];
const sceneIcons = [BookOpen, Bus, Heart, Coffee]
const sceneClips = ["schoolIntro", "busIntro"] as const;
const tileThemes = ["border-primary/25 bg-muted text-primary hover:bg-primary/15", "border-secondary/30 bg-peach text-peach-foreground hover:bg-secondary/15", "border-sky-foreground/25 bg-sky text-sky-foreground", "border-lilac-foreground/25 bg-lilac text-lilac-foreground"];

export default function Index() {
  const [lang, setLang] = useState<Lang>("ar");
  const [pick, setPick] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const closeCelebration = useCallback(() => setCelebrating(false), []);
  const t = copy[lang];
  const ar = lang === "ar";
  const Arrow = ar ? ArrowLeft : ArrowRight;
  const Chevron = ar ? ChevronLeft : ChevronRight;
  const goLesson = () => document.getElementById("scene")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div dir={ar ? "rtl" : "ltr"} className={cn("min-h-screen", !ar && "font-latin")}>
      <header className="border-b bg-card">
        <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
          <a href="#" className="flex items-center gap-2.5" aria-label={t.brand}>
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Sparkles size={23} /></span>
            <span className={cn("text-4xl leading-none text-primary", ar ? "brand" : "font-bold text-3xl")}>{t.brand}</span>
            <span className="ms-3 hidden text-xs text-muted-foreground md:block">{t.tag}</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm sm:flex">
            <a href="#journey" className="flex items-center gap-2 font-semibold text-primary"><BookOpen size={17} />{t.learn}</a>
            <a href="#scene" className="text-muted-foreground">{t.practice}</a>
          </nav>
          <Button variant="outline" size="sm" onClick={() => setLang(ar ? "en" : "ar")} className="gap-2 border-border bg-card"><Globe size={15} />{ar ? "English" : "عربي"}</Button>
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
                <Button variant="secondary" size="lg" onClick={() => { playFarida("schoolIntro"); goLesson(); }} className="h-12 px-6 font-semibold">{t.start}<Arrow size={18} /></Button>
                <span className="flex items-center gap-1.5 text-xs text-hero-foreground/75"><Clock3 size={14} />{t.small}</span>
              </div>
            </div>
            <div className="relative mx-auto h-[310px] w-full max-w-[460px] sm:h-[440px] md:h-[480px]">
              <img src={farida.url} alt={ar ? "فريدة، بنوتة مصرية كرتونية بتلوح بإيدها" : "Farida, a cheerful Egyptian cartoon girl waving"} className="farida-character absolute inset-x-0 bottom-0 mx-auto h-full w-full object-contain" />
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
          <div className="mb-5 flex items-end justify-between gap-3"><div><p className="mb-2 text-xs font-semibold text-primary">{t.journeySub} · A1</p><h2 className="text-xl font-semibold sm:text-2xl">{t.journey}</h2></div><span className="hidden text-xs text-muted-foreground sm:block">{t.unit}</span></div>
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 py-3 md:grid-cols-4 md:gap-x-8">
            {t.scenes.map((name, i) => {
              const Icon = sceneIcons[i];
              return <div key={name} className="flex min-w-0 flex-col items-center text-center"><div className="lesson-balloon mb-7"><Button variant="outline" disabled={i > 1} onClick={() => { if (i < 2) playFarida(sceneClips[i]); goLesson(); }} aria-label={`${name} · ${t.statuses[i]}`} className={cn("balloon-button relative h-full w-full flex-col gap-3 whitespace-normal rounded-full border-2 p-4 disabled:opacity-100", tileThemes[i])}><Icon size={38} strokeWidth={1.6} /><span className="text-base font-semibold">{name}</span><span className="absolute end-3 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-card/80">{i > 1 ? <LockKeyhole size={12} /> : <Chevron size={14} />}</span></Button></div><span className={cn("text-xs font-medium", i > 1 ? "text-muted-foreground" : "text-primary")}>{t.statuses[i]}</span></div>;
            })}
          </div>
        </section>

        <section id="scene" className="mx-auto grid max-w-6xl scroll-mt-6 gap-6 px-5 pb-12 md:grid-cols-[1.6fr_1fr] md:px-8">
          <div className="lesson-card overflow-hidden rounded-[28px] border-2 border-primary/15 bg-card">
            <div className="flex items-center justify-between gap-3 bg-muted px-5 py-5 sm:px-7"><div className="flex items-center gap-3"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground"><BookOpen size={25} /></span><div><p className="mb-1 text-xs text-primary">{t.sample}</p><h2 className="text-lg font-semibold">{t.scene}</h2></div></div><Sparkles size={24} className="shrink-0 text-primary" /></div>
            <div className="px-5 py-6 sm:px-7">
              <div className="flex items-center gap-3"><div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-peach"><img src={farida.url} alt="" className="absolute -top-1 left-1/2 w-[85px] max-w-none -translate-x-1/2" /></div><div><p className="text-xs text-primary">{t.lesson}</p><h3 className="mt-1 text-lg font-semibold">{t.question}</h3></div></div>
              <div className="question-bubble relative my-5 rounded-[22px] border border-accent/60 bg-accent/20 px-5 py-6 text-center"><p dir="rtl" className="font-body text-lg font-semibold">«{t.phrase}»</p></div>
              <LessonAudio arabic={ar} />
              <div className="grid gap-2.5 sm:grid-cols-2" dir="ltr">
                {choices.map((choice, i) => <Button key={choice} variant="outline" disabled={checked} onClick={() => setPick(i)} aria-pressed={pick === i} className={cn("min-h-14 h-auto justify-start gap-3 whitespace-normal rounded-2xl border-2 border-border bg-background px-3 py-3 text-start font-latin text-sm disabled:opacity-100", pick === i && "border-primary bg-primary/5 text-primary ring-1 ring-primary", checked && i === 0 && "border-success bg-success-soft text-success", checked && pick === i && i !== 0 && "border-destructive text-destructive")}><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current/20 bg-card text-xs">{checked && i === 0 ? <Check size={14} /> : String.fromCharCode(65 + i)}</span>{choice}</Button>)}
              </div>
              {checked && <div role="status" className={cn("mt-5 rounded-md p-4 text-sm", pick === 0 ? "bg-success-soft text-success" : "bg-secondary/10 text-foreground")}><p className="flex items-center gap-2 font-semibold"><CheckCircle2 size={18} />{pick === 0 ? t.right : t.wrong}</p>{pick !== 0 && <p dir="ltr" className="mt-2 font-latin">Good morning</p>}<p className="mt-2 leading-6">{t.explanation}</p><Button variant="outline" size="sm" onClick={() => playFarida("goodMorning")} className="mt-3 rounded-full bg-card"><Volume2 size={14} />{ar ? "اسمعها بصوت فريدة" : "Hear it from Farida"}</Button></div>}
              <div className="mt-5 flex justify-end"><Button disabled={pick === null} onClick={() => { if (checked) { setChecked(false); setPick(null); setCelebrating(false); } else { setChecked(true); setCelebrating(pick === 0); playFarida(pick === 0 ? "greatJob" : "tryAgain"); } }} className="h-12 w-full rounded-full px-6 sm:w-auto">{checked ? t.again : t.check}{checked ? <Arrow size={16} /> : <Check size={16} />}</Button></div>
            </div>
          </div>
          <aside className="flex flex-col justify-center border-t-2 border-accent py-6 md:px-5">
            <div className="flex items-center gap-3"><div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-accent/35"><img src={farida.url} alt="" className="absolute -top-1 left-1/2 w-[140px] max-w-none -translate-x-1/2" /></div><div><p className="text-xs text-muted-foreground">{t.note}</p><h2 className="mt-1 text-xl font-semibold">{t.bottom}</h2></div></div>
            <blockquote className="mt-5 border-s-2 border-secondary ps-4 text-base leading-8 text-muted-foreground">“{t.noteBody}”</blockquote>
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
