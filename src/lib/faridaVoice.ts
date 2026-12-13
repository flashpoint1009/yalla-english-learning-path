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
import { assetUrl } from "@/lib/assetUrl";

// Real recordings of Farida's voice, one complete clip per lesson moment.
export const faridaClips = {
  welcome: assetUrl(welcome.url), correct: assetUrl(correct.url), wrong: assetUrl(wrong.url), oneCoffee: assetUrl(oneCoffee.url),
  schoolIntro: assetUrl(schoolIntro.url), goodMorning: assetUrl(goodMorning.url), myName: assetUrl(myName.url), niceToMeet: assetUrl(niceToMeet.url),
  busIntro: assetUrl(busIntro.url), sitHere: assetUrl(sitHere.url), busThanks: assetUrl(busThanks.url), seeYou: assetUrl(seeYou.url),
  greatJob: assetUrl(greatJob.url), tryAgain: assetUrl(tryAgain.url), perfect: assetUrl(perfect.url),
  schoolHowAreYou: assetUrl(schoolHowAreYou.url), schoolFine: assetUrl(schoolFine.url), schoolQuestion: assetUrl(schoolQuestion.url), schoolComplete: assetUrl(schoolComplete.url),
  busWhereLive: assetUrl(busWhereLive.url), busDriverThanks: assetUrl(busDriverThanks.url), busQuestion: assetUrl(busQuestion.url), busComplete: assetUrl(busComplete.url),
  classIntro: assetUrl(classIntro.url), classOpenBook: assetUrl(classOpenBook.url), classPencil: assetUrl(classPencil.url),
  classCloseBook: assetUrl(classCloseBook.url), classQuestion: assetUrl(classQuestion.url), classComplete: assetUrl(classComplete.url),
  recessIntro: assetUrl(recessIntro.url), recessLetsPlay: assetUrl(recessLetsPlay.url), recessApple: assetUrl(recessApple.url),
  recessFun: assetUrl(recessFun.url), recessQuestion: assetUrl(recessQuestion.url), recessComplete: assetUrl(recessComplete.url),
  familyIntro: assetUrl(familyIntro.url), familyHungry: assetUrl(familyHungry.url), familyIceCream: assetUrl(familyIceCream.url),
  familyChocolate: assetUrl(familyChocolate.url), familyComplete: assetUrl(familyComplete.url),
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
