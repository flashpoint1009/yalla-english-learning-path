import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { initialStudio, studioSchema, type StudioData } from "@/lib/studioModel";
const Context = createContext<{ data: StudioData; save: (data: StudioData) => Promise<void>; ready: boolean; error: string }>({ data: initialStudio(), save: async () => {}, ready: false, error: "" });
async function database() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open("farida-studio", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("content");
    request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error);
  });
}
async function readData(): Promise<StudioData | undefined> {
  const db = await database();
  return new Promise((resolve, reject) => {
    const request = db.transaction("content").objectStore("content").get("lessons");
    request.onsuccess = () => { db.close(); resolve(request.result); }; request.onerror = () => { db.close(); reject(request.error); };
  });
}
async function writeData(data: StudioData) {
  const db = await database();
  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction("content", "readwrite"); tx.objectStore("content").put(data, "lessons");
    tx.oncomplete = () => { db.close(); resolve(); }; tx.onerror = () => { db.close(); reject(tx.error); };
  });
}
export function StudioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<StudioData>(initialStudio);
  const [ready, setReady] = useState(false); const [error, setError] = useState("");
  useEffect(() => { readData().then(stored => { if (stored) { const parsed = studioSchema.safeParse(stored); if (parsed.success) setData(parsed.data as StudioData); else setError("النسخة المحفوظة غير صالحة؛ الدروس الأصلية ظاهرة"); } }).catch(() => setError("الحفظ على الجهاز مش متاح في المتصفح ده")).finally(() => setReady(true)); }, []);
  const save = async (next: StudioData) => { await writeData(next); setData(next); };
  return <Context.Provider value={{ data, save, ready, error }}>{children}</Context.Provider>;
}
export const useStudio = () => useContext(Context);
