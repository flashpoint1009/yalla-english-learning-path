import type { FaridaClip } from "@/lib/faridaVoice";

export type LessonMoment = {
  arabic: string;
  english: string;
  phrase: string;
  clip: FaridaClip;
};

export type Lesson = {
  id: string;
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  introClip: FaridaClip;
  moments: LessonMoment[];
  question: {
    arabic: string;
    english: string;
    choices: string[];
    answer: number;
    explanation: { ar: string; en: string };
    questionClip?: FaridaClip;
    answerClip: FaridaClip;
  };
  completionClip: FaridaClip;
};

export const lessons: Lesson[] = [
  {
    id: "school",
    title: { ar: "أول يوم في المدرسة", en: "First day of school" },
    subtitle: { ar: "نسلّم ونتعرّف على صحابنا", en: "Greet and meet your friends" },
    introClip: "schoolIntro",
    moments: [
      { arabic: "أول ما نشوف صحابنا الصبح، بنسلّم عليهم ونقول:", english: "When you see your friends in the morning, say:", phrase: "Good morning!", clip: "goodMorning" },
      { arabic: "عشان نسأل صاحبنا عامل إيه، بنقول:", english: "To ask your friend how they are, say:", phrase: "How are you?", clip: "schoolHowAreYou" },
      { arabic: "ولما حد يسألنا، بنرد بابتسامة ونقول:", english: "When someone asks you, smile and answer:", phrase: "I'm fine, thank you!", clip: "schoolFine" },
    ],
    question: {
      arabic: "صاحبك سألك How are you؟ هترد عليه بإيه؟",
      english: "Your friend asks “How are you?” What do you answer?",
      choices: ["I'm fine, thank you!", "Good night!", "See you tomorrow!", "Open your book!"],
      answer: 0,
      explanation: { ar: "How are you؟ يعني «عامل إيه؟»، وبنرد I'm fine, thank you! يعني «أنا تمام، شكرًا».", en: "“How are you?” asks how someone is. Answer “I'm fine, thank you!”" },
      questionClip: "schoolQuestion",
      answerClip: "schoolFine",
    },
    completionClip: "schoolComplete",
  },
  {
    id: "bus",
    title: { ar: "في باص المدرسة", en: "On the school bus" },
    subtitle: { ar: "نتكلم بلطف في الطريق", en: "Kind words on the way" },
    introClip: "busIntro",
    moments: [
      { arabic: "لو عايز تقعد جنب صاحبك، اسأله بأدب:", english: "To sit next to your friend, ask politely:", phrase: "Can I sit here?", clip: "sitHere" },
      { arabic: "عايز تعرف صاحبتك ساكنة فين؟ اسألها:", english: "To ask where your friend lives, say:", phrase: "Where do you live?", clip: "busWhereLive" },
      { arabic: "لما نوصل بالسلامة، نشكر عمو السواق ونقول:", english: "When you arrive safely, thank the driver:", phrase: "Thank you, have a nice day!", clip: "busDriverThanks" },
    ],
    question: {
      arabic: "وصلت بالسلامة وعايز تشكر السواق، هتقوله إيه؟",
      english: "You arrived safely. What do you say to thank the driver?",
      choices: ["Thank you, have a nice day!", "A pencil, please!", "I'm hungry!", "Let's play!"],
      answer: 0,
      explanation: { ar: "Thank you يعني «شكرًا»، وHave a nice day يعني «يومك سعيد».", en: "“Thank you” expresses thanks, and “Have a nice day” wishes someone a good day." },
      questionClip: "busQuestion",
      answerClip: "busDriverThanks",
    },
    completionClip: "busComplete",
  },
  {
    id: "classroom",
    title: { ar: "جوة الفصل", en: "In the classroom" },
    subtitle: { ar: "الكتاب والقلم وتعليمات المِس", en: "Books, pencils and instructions" },
    introClip: "classIntro",
    moments: [
      { arabic: "المِس عايزانا نفتح الكتاب، فبتقول:", english: "The teacher wants you to open your book, so she says:", phrase: "Open your book!", clip: "classOpenBook" },
      { arabic: "نسيت قلمك الرصاص؟ اطلب من صاحبك بأدب:", english: "Forgot your pencil? Ask your friend politely:", phrase: "A pencil, please!", clip: "classPencil" },
      { arabic: "ولما الدرس يخلص والمِس تطلب نقفل الكتاب، بتقول:", english: "At the end of the lesson, the teacher says:", phrase: "Close your book!", clip: "classCloseBook" },
    ],
    question: {
      arabic: "المِس عايزاكم تفتحوا الكتاب، هتقول إيه؟",
      english: "The teacher wants you to open your books. What does she say?",
      choices: ["Open your book!", "Close your book!", "That was fun!", "Can I sit here?"],
      answer: 0,
      explanation: { ar: "Open يعني «افتح»، أما Close فمعناها «اقفل». Open your book يعني «افتح كتابك».", en: "“Open” and “close” are opposites. “Open your book” is the instruction to open it." },
      questionClip: "classQuestion",
      answerClip: "classOpenBook",
    },
    completionClip: "classComplete",
  },
  {
    id: "recess",
    title: { ar: "وقت الفسحة", en: "Recess time" },
    subtitle: { ar: "نلعب ونشارك الأكل مع صحابنا", en: "Play and share with friends" },
    introClip: "recessIntro",
    moments: [
      { arabic: "عايز صاحبك يلعب معاك؟ قوله بحماس:", english: "Want your friend to play with you? Say with excitement:", phrase: "Let's play!", clip: "recessLetsPlay" },
      { arabic: "معاك تفاحة وعايز تشاركها مع صاحبتك، اسألها:", english: "To share your apple with a friend, ask:", phrase: "Do you want an apple?", clip: "recessApple" },
      { arabic: "لعبتوا وانبسطتوا؟ عبّر عن المتعة وقول:", english: "Had a great time playing? Say:", phrase: "That was fun!", clip: "recessFun" },
    ],
    question: {
      arabic: "عايز تشد صاحبك يلعب معاك كورة، هتقوله إيه؟",
      english: "You want your friend to play ball with you. What do you say?",
      choices: ["Let's play!", "Close your book!", "Where do you live?", "Good morning, teacher!"],
      answer: 0,
      explanation: { ar: "Let's play معناها «يلا نلعب». استخدمها لما تدعو حد يلعب معاك.", en: "“Let's play!” invites someone to play with you." },
      questionClip: "recessQuestion",
      answerClip: "recessLetsPlay",
    },
    completionClip: "recessComplete",
  },
  {
    id: "family",
    title: { ar: "مشوار مع بابا وماما", en: "Out with mom and dad" },
    subtitle: { ar: "نطلب آيس كريم ونختار النكهة", en: "Order ice cream and choose a flavor" },
    introClip: "familyIntro",
    moments: [
      { arabic: "لو جعان وعايز تقول لبابا، قول:", english: "If you are hungry and want to tell your dad, say:", phrase: "I'm hungry!", clip: "familyHungry" },
      { arabic: "اطلب الآيس كريم بأدب وقول:", english: "Order your ice cream politely:", phrase: "One ice cream, please!", clip: "familyIceCream" },
      { arabic: "لو بتحب الشوكولاتة، اختار النكهة وقول:", english: "If you love chocolate, choose your flavor:", phrase: "Chocolate, please!", clip: "familyChocolate" },
    ],
    question: {
      arabic: "عايز تطلب آيس كريم بأدب، هتقول إيه؟",
      english: "You want to order an ice cream politely. What do you say?",
      choices: ["One ice cream, please!", "I'm fine, thank you!", "A pencil, please!", "See you tomorrow!"],
      answer: 0,
      explanation: { ar: "One ice cream, please يعني «واحد آيس كريم، لو سمحت». ولو عايز شوكولاتة قول Chocolate, please.", en: "“One ice cream, please!” is a polite order. Say “Chocolate, please!” to choose chocolate." },
      answerClip: "familyIceCream",
    },
    completionClip: "familyComplete",
  },
];
