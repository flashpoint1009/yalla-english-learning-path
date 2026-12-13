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
import schoolHowAreYou from "@/assets/farida_schoolHowAreYou.mp3.asset.json";
import schoolFine from "@/assets/farida_schoolFine.mp3.asset.json";
import schoolQuestion from "@/assets/farida_schoolQuestion.mp3.asset.json";
import schoolComplete from "@/assets/farida_schoolComplete.mp3.asset.json";
import busWhereLive from "@/assets/farida_busWhereLive.mp3.asset.json";
import busDriverThanks from "@/assets/farida_busDriverThanks.mp3.asset.json";
import busQuestion from "@/assets/farida_busQuestion.mp3.asset.json";
import busComplete from "@/assets/farida_busComplete.mp3.asset.json";
import classIntro from "@/assets/farida_classIntro.mp3.asset.json";
import classOpenBook from "@/assets/farida_classOpenBook.mp3.asset.json";
import classPencil from "@/assets/farida_classPencil.mp3.asset.json";
import classCloseBook from "@/assets/farida_classCloseBook.mp3.asset.json";
import classQuestion from "@/assets/farida_classQuestion.mp3.asset.json";
import classComplete from "@/assets/farida_classComplete.mp3.asset.json";
import recessIntro from "@/assets/farida_recessIntro.mp3.asset.json";
import recessLetsPlay from "@/assets/farida_recessLetsPlay.mp3.asset.json";
import recessApple from "@/assets/farida_recessApple.mp3.asset.json";
import recessFun from "@/assets/farida_recessFun.mp3.asset.json";
import recessQuestion from "@/assets/farida_recessQuestion.mp3.asset.json";
import recessComplete from "@/assets/farida_recessComplete.mp3.asset.json";
import familyIntro from "@/assets/farida_familyIntro.mp3.asset.json";
import familyHungry from "@/assets/farida_familyHungry.mp3.asset.json";
import familyIceCream from "@/assets/farida_familyIceCream.mp3.asset.json";
import familyChocolate from "@/assets/farida_familyChocolate.mp3.asset.json";
import familyComplete from "@/assets/farida_familyComplete.mp3.asset.json";

// Real recordings of Farida's voice, one complete clip per lesson moment.
export const faridaClips = {
  welcome: welcome.url, correct: correct.url, wrong: wrong.url, oneCoffee: oneCoffee.url,
  schoolIntro: schoolIntro.url, goodMorning: goodMorning.url, myName: myName.url, niceToMeet: niceToMeet.url,
  busIntro: busIntro.url, sitHere: sitHere.url, busThanks: busThanks.url, seeYou: seeYou.url,
  greatJob: greatJob.url, tryAgain: tryAgain.url, perfect: perfect.url,
  schoolHowAreYou: schoolHowAreYou.url, schoolFine: schoolFine.url, schoolQuestion: schoolQuestion.url, schoolComplete: schoolComplete.url,
  busWhereLive: busWhereLive.url, busDriverThanks: busDriverThanks.url, busQuestion: busQuestion.url, busComplete: busComplete.url,
  classIntro: classIntro.url, classOpenBook: classOpenBook.url, classPencil: classPencil.url,
  classCloseBook: classCloseBook.url, classQuestion: classQuestion.url, classComplete: classComplete.url,
  recessIntro: recessIntro.url, recessLetsPlay: recessLetsPlay.url, recessApple: recessApple.url,
  recessFun: recessFun.url, recessQuestion: recessQuestion.url, recessComplete: recessComplete.url,
  familyIntro: familyIntro.url, familyHungry: familyHungry.url, familyIceCream: familyIceCream.url,
  familyChocolate: familyChocolate.url, familyComplete: familyComplete.url,
} as const;
export type FaridaClip = keyof typeof faridaClips;

let current: HTMLAudioElement | null = null;
export function stopFarida() {
  current?.pause();
  current = null;
}
export function playFarida(clip: FaridaClip) {
  current?.pause();
  current = new Audio(faridaClips[clip]);
  current.play().catch(() => {});
  return current;
}
