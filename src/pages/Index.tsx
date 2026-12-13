import { useState } from "react";
import { Flame, Gem, Heart, Star, Lock, Check, BookOpen, Trophy, User, Home, Volume2, X, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

type Lang = "ar" | "en";
const T = {
  ar: { tag: "اتعلم إنجليزي بالمصري", hero: "الإنجليزي بقى سهل… وبلهجتنا!", sub: "دروس ٥ دقايق، شرح بالمصري، وتحديات يومية تخليك فهلوي في الإنجليزي.", start: "يلا نبدأ", path: "مسار التعلم", unit: "الوحدة ١: في القهوة ☕", unitSub: "اطلب، سلّم، واتعرّف", lesson: "درس تجريبي", q: "اختار الترجمة الصح", check: "اتأكد", right: "عاش يا وحش! 🎉", wrong: "قربت! الصح هو:", next: "كمّل", home: "الرئيسية", league: "الدوري", profile: "حسابي", learn: "اتعلم", features: [["🎙️","نطق بالذكاء الاصطناعي","اتكلم والتطبيق يصححلك"],["🇪🇬","شرح بالعامية","زي ما صاحبك بيشرحلك"],["🔥","سلسلة يومية","حافظ على الحماس كل يوم"]] },
  en: { tag: "Learn English the Egyptian way", hero: "English made easy… in our dialect!", sub: "5-minute lessons, Egyptian Arabic explanations, and daily challenges.", start: "Let's go", path: "Learning path", unit: "Unit 1: At the café ☕", unitSub: "Order, greet & introduce", lesson: "Sample lesson", q: "Pick the right translation", check: "Check", right: "Awesome! 🎉", wrong: "Close! Correct answer:", next: "Continue", home: "Home", league: "League", profile: "Profile", learn: "Learn", features: [["🎙️","AI pronunciation","Speak and get instant feedback"],["🇪🇬","Explained in Egyptian","Like a friend explaining"],["🔥","Daily streaks","Stay motivated every day"]] },
};

const Mascot = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 120 120" className={className}>
    <ellipse cx="60" cy="112" rx="30" ry="5" fill="hsl(var(--foreground) / .12)" />
    <path d="M60 10 C90 10 104 40 104 66 C104 94 84 106 60 106 C36 106 16 94 16 66 C16 40 30 10 60 10Z" fill="hsl(var(--primary))" />
    <path d="M60 50 C80 50 90 66 90 80 C90 96 76 102 60 102 C44 102 30 96 30 80 C30 66 40 50 60 50Z" fill="hsl(var(--secondary))" opacity=".9" />
    <circle cx="44" cy="46" r="13" fill="white" /><circle cx="76" cy="46" r="13" fill="white" />
    <circle cx="46" cy="48" r="6" fill="hsl(var(--foreground))" /><circle cx="74" cy="48" r="6" fill="hsl(var(--foreground))" />
    <circle cx="48" cy="45" r="2" fill="white" /><circle cx="76" cy="45" r="2" fill="white" />
    <path d="M54 62 L60 70 L66 62Z" fill="hsl(var(--accent))" />
    <path d="M34 14 L60 4 L86 14 L60 22Z" fill="hsl(var(--accent))" /><circle cx="60" cy="4" r="4" fill="hsl(var(--secondary))" />
  </svg>
);

const nodes = [
  { s: "done", e: "👋", x: 0 }, { s: "done", e: "☕", x: -60 }, { s: "current", e: "🗣️", x: -30 },
  { s: "locked", e: "🍞", x: 40 }, { s: "chest", e: "🎁", x: 70 }, { s: "locked", e: "🚕", x: 20 },
];

const choices = [{ en: "One coffee, please", ok: true }, { en: "Where is the station?" }, { en: "Good morning" }, { en: "I am hungry" }];

export default function Index() {
  const [lang, setLang] = useState<Lang>("ar");
  const [pick, setPick] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const t = T[lang];
  const ok = pick !== null && choices[pick].ok;

  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} className={cn("min-h-screen", lang === "en" && "font-latin")}>
      <header className="sticky top-0 z-20 bg-background/85 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-5 py-3">
          <div className="flex items-center gap-2"><Mascot className="w-10 h-10" /><span className="text-2xl font-extrabold text-primary">{lang === "ar" ? "فهلوي" : "Fahlawy"}</span></div>
          <div className="flex items-center gap-4 font-bold">
            <span className="flex items-center gap-1 text-accent"><Flame className="w-5 h-5 fill-current" />12</span>
            <span className="flex items-center gap-1 text-primary"><Gem className="w-5 h-5" />340</span>
            <span className="flex items-center gap-1 text-destructive"><Heart className="w-5 h-5 fill-current" />5</span>
            <button onClick={() => setLang(lang === "ar" ? "en" : "ar")} className="btn-ghost3d px-3 py-1.5 flex items-center gap-1 text-sm"><Globe className="w-4 h-4" />{lang === "ar" ? "EN" : "عربي"}</button>
          </div>
        </div>
      </header>

      <section className="bg-nile text-primary-foreground relative overflow-hidden">
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-sunset opacity-30 blur-3xl" />
        <div className="max-w-6xl mx-auto px-5 py-16 grid md:grid-cols-2 gap-10 items-center relative">
          <div>
            <span className="inline-block bg-secondary text-secondary-foreground rounded-full px-4 py-1 font-bold text-sm mb-4">{t.tag}</span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">{t.hero}</h1>
            <p className="text-lg opacity-90 mb-8">{t.sub}</p>
            <a href="#lesson" className="btn-sun3d inline-block px-10 py-4 text-xl">{t.start}</a>
          </div>
          <div className="relative flex justify-center">
            <Mascot className="w-64 h-64 floaty drop-shadow-2xl" />
            <div className="absolute top-2 end-4 bg-card text-card-foreground rounded-2xl px-4 py-2 font-bold shadow-xl">Hello! 👋 <span className="text-muted-foreground">= أهلاً يا باشا</span></div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-12 grid md:grid-cols-3 gap-5">
        {t.features.map(([e, h, p]) => (
          <div key={h} className="bg-card rounded-3xl p-6 border-2 shadow-[0_6px_0_hsl(var(--border))]">
            <div className="text-4xl mb-3">{e}</div><h3 className="text-xl font-extrabold">{h}</h3><p className="text-muted-foreground">{p}</p>
          </div>
        ))}
      </section>

      <section className="max-w-6xl mx-auto px-5 pb-20 grid lg:grid-cols-2 gap-8 items-start">
        {/* Path */}
        <div className="bg-card rounded-[2rem] border-2 overflow-hidden">
          <div className="bg-primary text-primary-foreground p-5 flex justify-between items-center">
            <div><p className="text-sm opacity-80">{t.path}</p><h3 className="text-xl font-extrabold">{t.unit}</h3><p className="text-sm opacity-90">{t.unitSub}</p></div>
            <BookOpen className="w-8 h-8" />
          </div>
          <div className="py-8 flex flex-col items-center gap-5">
            {nodes.map((n, i) => (
              <div key={i} style={{ transform: `translateX(${n.x}px)` }} className="relative">
                {n.s === "current" && <span className="absolute -top-9 left-1/2 -translate-x-1/2 bg-card border-2 rounded-xl px-3 py-1 text-sm font-bold text-primary whitespace-nowrap animate-bounce">{t.start}</span>}
                <div className={cn("w-[72px] h-[72px] rounded-full flex items-center justify-center text-3xl",
                  n.s === "done" && "bg-secondary shadow-[0_6px_0_hsl(var(--secondary-deep))]",
                  n.s === "current" && "bg-primary shadow-[0_6px_0_hsl(var(--primary-deep))] ring-8 ring-primary/20",
                  n.s === "chest" && "bg-accent shadow-[0_6px_0_hsl(var(--accent-deep))]",
                  n.s === "locked" && "bg-muted shadow-[0_6px_0_hsl(var(--border))] grayscale opacity-70")}>
                  {n.s === "done" ? <Check className="w-9 h-9 text-secondary-foreground" strokeWidth={4} /> : n.s === "locked" ? <Lock className="w-7 h-7 text-muted-foreground" /> : n.e}
                </div>
              </div>
            ))}
          </div>
          <nav className="border-t grid grid-cols-4 text-xs font-bold text-muted-foreground">
            {[[Home, t.learn, true], [Trophy, t.league], [Star, t.home], [User, t.profile]].map(([I, l, a]: any, i) => (
              <div key={i} className={cn("py-3 flex flex-col items-center gap-1", a && "text-primary")}><I className="w-6 h-6" />{l}</div>
            ))}
          </nav>
        </div>

        {/* Lesson */}
        <div id="lesson" className="bg-card rounded-[2rem] border-2 p-6 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <X className="w-6 h-6 text-muted-foreground" />
            <div className="flex-1 h-4 bg-muted rounded-full overflow-hidden"><div className="h-full w-3/5 bg-primary rounded-full" /></div>
            <Heart className="w-6 h-6 text-destructive fill-current" />
          </div>
          <p className="text-sm font-bold text-accent mb-1">{t.lesson}</p>
          <h3 className="text-2xl font-extrabold mb-5">{t.q}</h3>
          <div className="flex items-end gap-3 mb-6" dir="rtl">
            <Mascot className="w-20 h-20 shrink-0" />
            <div className="relative bg-muted rounded-2xl px-5 py-3 text-xl font-bold flex items-center gap-2 font-display">
              <Volume2 className="w-5 h-5 text-primary" /> واحد قهوة لو سمحت
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-6" dir="ltr">
            {choices.map((c, i) => (
              <button key={i} disabled={checked} onClick={() => setPick(i)}
                className={cn("btn-ghost3d p-4 font-latin text-lg", pick === i && "border-primary bg-primary/10 text-primary shadow-[0_4px_0_hsl(var(--primary))]")}>{c.en}</button>
            ))}
          </div>
          {!checked ? (
            <button disabled={pick === null} onClick={() => setChecked(true)} className="btn-primary3d py-4 text-xl disabled:opacity-40">{t.check}</button>
          ) : (
            <div className={cn("rounded-2xl p-5", ok ? "bg-primary/15" : "bg-destructive/15")}>
              <p className={cn("text-xl font-extrabold mb-1", ok ? "text-primary" : "text-destructive")}>{ok ? t.right : t.wrong}</p>
              {!ok && <p className="font-latin font-bold mb-2">One coffee, please</p>}
              <p className="text-sm text-muted-foreground mb-3">💡 "please" = "لو سمحت" — حطها في الآخر وانت بتطلب أي حاجة.</p>
              <button onClick={() => { setPick(null); setChecked(false); }} className={cn("w-full py-3 text-lg", ok ? "btn-primary3d" : "btn-sun3d")}>{t.next}</button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
