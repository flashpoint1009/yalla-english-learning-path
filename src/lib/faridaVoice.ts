import welcome from "@/assets/farida_welcome.mp3.asset.json";
import correct from "@/assets/farida_correct.mp3.asset.json";
import wrong from "@/assets/farida_wrong.mp3.asset.json";
import oneCoffee from "@/assets/farida_one_coffee.mp3.asset.json";

// Real recordings of Farida's voice, one clip per lesson moment.
export const faridaClips = { welcome: welcome.url, correct: correct.url, wrong: wrong.url, oneCoffee: oneCoffee.url } as const;
export type FaridaClip = keyof typeof faridaClips;

let current: HTMLAudioElement | null = null;
export function playFarida(clip: FaridaClip) {
  current?.pause();
  current = new Audio(faridaClips[clip]);
  current.play().catch(() => {});
  return current;
}
