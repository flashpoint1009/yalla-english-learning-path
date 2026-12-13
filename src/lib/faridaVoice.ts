import welcome from "@/assets/farida_welcome.mp3.asset.json";
import correct from "@/assets/farida_correct.mp3.asset.json";
import wrong from "@/assets/farida_wrong.mp3.asset.json";
import oneCoffee from "@/assets/farida_one_coffee.mp3.asset.json";
import schoolIntro from "@/assets/farida_school_intro.mp3.asset.json";
import goodMorning from "@/assets/farida_good_morning.mp3.asset.json";
import myName from "@/assets/farida_my_name.mp3.asset.json";
import niceToMeet from "@/assets/farida_nice_to_meet.mp3.asset.json";
import busIntro from "@/assets/farida_bus_intro.mp3.asset.json";
import sitHere from "@/assets/farida_sit_here.mp3.asset.json";
import busThanks from "@/assets/farida_bus_thanks.mp3.asset.json";
import seeYou from "@/assets/farida_see_you.mp3.asset.json";
import greatJob from "@/assets/farida_great_job_v2.mp3.asset.json";
import tryAgain from "@/assets/farida_try_again_v3.mp3.asset.json";
import perfect from "@/assets/farida_perfect_v3.mp3.asset.json";

// Real recordings of Farida's voice, one clip per lesson moment.
export const faridaClips = {
  welcome: welcome.url, correct: correct.url, wrong: wrong.url, oneCoffee: oneCoffee.url,
  schoolIntro: schoolIntro.url, goodMorning: goodMorning.url, myName: myName.url, niceToMeet: niceToMeet.url,
  busIntro: busIntro.url, sitHere: sitHere.url, busThanks: busThanks.url, seeYou: seeYou.url,
  greatJob: greatJob.url, tryAgain: tryAgain.url, perfect: perfect.url,
} as const;
export type FaridaClip = keyof typeof faridaClips;

let current: HTMLAudioElement | null = null;
export function playFarida(clip: FaridaClip) {
  current?.pause();
  current = new Audio(faridaClips[clip]);
  current.play().catch(() => {});
  return current;
}
