import { useState } from "react";
import { Globe, Mic, Send, Ticket, ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Lang = "ar" | "en";
const T = {
  ar: { brand: "فهلوي", tag: "إنجليزي على الطريقة المصرية", h1a: "اتكلم إنجليزي", h1b: "زي ما بتهزر مع صحابك", sub: "مش حفظ قواعد. مواقف حقيقية من يومك — القهوة، التاكسي، الإنترفيو — وشرح بالعامية.", cta: "احجز أول رحلة", line: "خط الرحلة", stops: ["التعارف", "القهوة", "التاكسي", "السوق", "الإنترفيو", "السفر"], now: "انت هنا", chat: "موقف: في القهوة", hint: "اكتب ردك بالإنجليزي…", tip: "💡 حلوة! بس قول \"please\" في الآخر عشان تبقى ذوق.", f: [["٠١","مواقف مش دروس","كل محطة موقف هتعيشه فعلاً"],["٠٢","مدرّس بالعامية","بيصححلك ويهزر معاك"],["٠٣","ميكروفون فهلوي","اتكلم وخد تقييم لنطقك"]] },
  en: { brand: "Fahlawy", tag: "English, the Egyptian way", h1a: "Speak English", h1b: "like you joke with friends", sub: "No grammar drills. Real situations from your day — café, taxi, interview — explained in Egyptian Arabic.", cta: "Book your first ride", line: "The route", stops: ["Intro", "Café", "Taxi", "Market", "Interview", "Travel"], now: "You're here", chat: "Scene: at the café", hint: "Type your reply in English…", tip: "💡 Nice! Add \"please\" at the end to sound polite.", f: [["01","Scenes, not lessons","Every stop is a real situation"],["02","A tutor in Egyptian","Corrects you and jokes along"],["03","Fahlawy mic","Speak and get pronunciation feedback"]] },
};

const script = [
  { me: false, en: "Hi! What can I get you?", ar: "أهلاً! تحب تشرب إيه؟" },
  { me: true, en: "One coffee", ar: "" },
];

export default function Index() {
  const [lang, setLang] = useState<Lang>("ar");
  const [msgs, setMsgs] = useState(script);
  const [txt, setTxt] = useState("");
  const t = T[lang]; const ar = lang === "ar"; const Arrow = ar ? ArrowLeft : ArrowRight;

  const send = () => { if (!txt.trim()) return; setMsgs([...msgs, { me: true, en: txt, ar: "" }, { me: false, en: "Sure! Coming right up ☕", ar: "حاضر! ثواني وتكون عندك" }]); setTxt(""); };

  return (
    <div dir={ar ? "rtl" : "ltr"} className="min-h-screen paper font-body">
      <header className="border-b-2 bg-background">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-5 py-4">
          <div className="flex items-baseline gap-3">
            <span className={cn("text-4xl", ar ? "font-display" : "font-latin font-bold")}>{t.brand}</span>
            <span className="hidden sm:inline text-sm text-muted-foreground">{t.tag}</span>
          </div>
          <button onClick={() => setLang(ar ? "en" : "ar")} className="ink-btn bg-accent px-3 py-1.5 flex items-center gap-2 text-sm"><Globe className="w-4 h-4" />{ar ? "English" : "عربي"}</button>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-5 pt-14 pb-10 grid md:grid-cols-[1.2fr_1fr] gap-10 items-center">
        <div>
          <h1 className={cn("leading-[1.05] mb-6", ar ? "font-display text-6xl md:text-8xl" : "font-latin font-bold text-5xl md:text-7xl")}>
            {t.h1a}<br /><span className="text-secondary">{t.h1b}</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-lg mb-8">{t.sub}</p>
          <a href="#scene" className="ink-btn inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-7 py-3 text-lg"><Ticket className="w-5 h-5" />{t.cta}<Arrow className="w-5 h-5" /></a>
        </div>
        <div className="relative h-80">
          <div className="absolute inset-6 ink-card bg-accent rotate-3" />
          <div className="absolute inset-6 ink-card -rotate-2 p-6 flex flex-col justify-between">
            <div className="flex justify-between font-latin text-sm font-bold"><span>CAIRO ➜ LONDON</span><span>No. 001</span></div>
            <div className={cn("text-5xl", ar ? "font-display" : "font-latin font-bold")}>"Excuse me…"</div>
            <div className="text-xl">= «لو سمحت يا كابتن…»</div>
            <div className="border-t-2 border-dashed pt-3 flex justify-between text-sm"><span>{t.line}</span><span className="font-latin font-bold">A1 · 5 min</span></div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 pb-12">
        <div className="ink-card p-6">
          <p className="text-sm font-bold text-muted-foreground mb-6">{t.line}</p>
          <div className="relative">
            <div className="absolute top-3 inset-x-3 h-2 bg-muted rounded-full" />
            <div className="absolute top-3 start-3 h-2 bg-secondary rounded-full" style={{ width: "36%" }} />
            <div className="relative grid grid-cols-6">
              {t.stops.map((s, i) => (
                <div key={s} className="flex flex-col items-center gap-2 text-center">
                  <div className={cn("w-8 h-8 rounded-full border-2 bg-card", i < 2 && "bg-secondary", i === 2 && "bg-accent ring-4 ring-accent/40")} />
                  <span className={cn("text-sm font-semibold", i > 2 && "text-muted-foreground")}>{s}</span>
                  {i === 2 && <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded">{t.now}</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 pb-20 grid lg:grid-cols-[1fr_1.3fr] gap-8 items-start">
        <div className="grid gap-5">
          {t.f.map(([n, h, p]) => (
            <div key={n} className="flex gap-4 items-start border-b-2 pb-5">
              <span className="font-latin font-bold text-4xl text-secondary">{n}</span>
              <div><h3 className={cn("text-2xl", ar ? "font-display" : "font-latin font-bold")}>{h}</h3><p className="text-muted-foreground">{p}</p></div>
            </div>
          ))}
        </div>

        <div id="scene" className="ink-card overflow-hidden">
          <div className="bg-primary text-primary-foreground px-5 py-3 flex justify-between items-center">
            <span className="font-semibold">{t.chat}</span><span className="text-xl">☕</span>
          </div>
          <div className="p-5 space-y-4 min-h-[300px] bg-background/60">
            {msgs.map((m, i) => (
              <div key={i} className={cn("flex", m.me ? "justify-start" : "justify-end")} dir="ltr">
                <div className={cn("max-w-[75%] border-2 rounded-md px-4 py-2", m.me ? "bg-accent" : "bg-card")}>
                  <p className="font-latin font-bold">{m.en}</p>
                  {m.ar && <p dir="rtl" className="text-sm text-muted-foreground">{m.ar}</p>}
                </div>
              </div>
            ))}
            <div className="border-2 border-dashed border-teal rounded-md px-4 py-2 text-sm" style={{ borderColor: "hsl(var(--teal))" }}>{t.tip}</div>
          </div>
          <div className="border-t-2 p-3 flex gap-2" dir="ltr">
            <button className="ink-btn bg-secondary text-secondary-foreground p-3" aria-label="mic"><Mic className="w-5 h-5" /></button>
            <input value={txt} onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder={t.hint} dir="auto" className="flex-1 border-2 rounded-md px-3 bg-card font-latin outline-none focus:ring-2 ring-ring" />
            <button onClick={send} className="ink-btn bg-accent p-3" aria-label="send"><Send className="w-5 h-5" /></button>
          </div>
        </div>
      </section>
    </div>
  );
}
