import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Client-side gate only: keeps casual visitors out of the studio, not real security.
const PASS = "Emad1009";
const KEY = "farida-studio-unlocked";

export default function StudioGate({ children }: { children: ReactNode }) {
  const [ok, setOk] = useState(() => sessionStorage.getItem(KEY) === "1");
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  if (ok) return <>{children}</>;
  return <div dir="rtl" className="flex min-h-screen items-center justify-center bg-background p-6">
    <form onSubmit={e => { e.preventDefault(); if (value === PASS) { sessionStorage.setItem(KEY, "1"); setOk(true); } else setError(true); }} className="w-full max-w-sm space-y-4 rounded-2xl border bg-card p-6">
      <h1 className="text-xl font-semibold">الاستوديو</h1>
      <Input type="password" aria-label="كلمة السر" placeholder="كلمة السر" value={value} onChange={e => { setValue(e.target.value); setError(false); }} autoFocus />
      {error && <p role="alert" className="text-sm text-destructive">كلمة السر غلط</p>}
      <Button type="submit" className="w-full">ادخل</Button>
    </form>
  </div>;
}
