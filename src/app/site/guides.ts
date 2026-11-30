/**
 * Search-friendly guide pages. Each one answers a question students actually type into Google and points to the part of FocusX
 * that solves it. Everything said about the app here is true of the app today: Android only, 3-day trial, parents see study totals only.
 */
export interface Guide {
  slug: string;
  /** <title> and card title. */
  title: string;
  h1: string;
  description: string;
  keywords: string[];
  intro: string;
  sections: { h2: string; paragraphs?: string[]; bullets?: string[] }[];
  faq: { q: string; a: string }[];
  related: string[];
}

export const GUIDES: Guide[] = [
  {
    slug: "block-instagram-reels-while-studying",
    title: "How to Block Instagram Reels While Studying (Android)",
    h1: "How to block Instagram Reels while studying",
    description: "Stop Reels from eating your study hours. Learn how to block Instagram Reels on Android during a focus session and keep the rest of the app for messages.",
    keywords: ["block instagram reels", "how to block reels while studying", "instagram reels blocker android", "stop watching reels", "app blocker for students"],
    intro: "You open Instagram to reply to one message and forty minutes later you are still scrolling Reels. Willpower rarely wins against a feed designed to never end. The fix is to make Reels unavailable exactly when you study.",
    sections: [
      {
        h2: "Why Reels are so hard to quit",
        paragraphs: [
          "Reels autoplay, load the next video instantly and reward you with something new every few seconds. That keeps your brain in a loop of small rewards, so “five more minutes” turns into an hour. Deleting the app works for a day, then you install it again.",
        ],
      },
      {
        h2: "Block only the Reels feed, not the whole app",
        paragraphs: [
          "FocusX can block just the Reels screen inside Instagram. During a focus session, if you open Reels you are sent back and shown a screen with the time left in your session. Chats and posts stay available, so you do not lose touch with friends or miss a study group message.",
        ],
        bullets: [
          "Start a focus timer, a stopwatch or a Pomodoro session.",
          "Reels (and YouTube Shorts) are blocked until the session ends.",
          "Breaks pause blocking, so you can relax on purpose and then get back to work.",
        ],
      },
      {
        h2: "Make it a habit",
        paragraphs: [
          "Plan your sessions in the planner and get a reminder exactly when each one starts. Every finished session grows your streak, which gives you a reason to protect your study time.",
        ],
      },
    ],
    faq: [
      { q: "Can I block Instagram Reels without blocking Instagram?", a: "Yes. FocusX has a separate switch for Reels, so the rest of Instagram can stay open if you want it to." },
      { q: "Does it work on iPhone?", a: "No. FocusX is for Android phones running Android 8.0 or newer." },
    ],
    related: ["block-youtube-shorts-for-students", "how-to-stop-phone-addiction-while-studying", "pomodoro-study-timer-app"],
  },
  {
    slug: "block-youtube-shorts-for-students",
    title: "Block YouTube Shorts but Keep Lectures (Student Guide)",
    h1: "How to block YouTube Shorts and still watch lectures",
    description: "Many students study from YouTube. Here is how to block only YouTube Shorts on Android so lectures keep working but the scroll stops.",
    keywords: ["block youtube shorts", "youtube shorts blocker android", "block shorts but allow youtube", "study with youtube lectures", "focus app for students"],
    intro: "For a lot of students YouTube is a classroom: free lectures for JEE, NEET, UPSC and school subjects. Blocking the whole app would hurt your studies. The real problem is Shorts, the endless vertical feed one swipe away from a lecture.",
    sections: [
      {
        h2: "Why blocking the whole app does not work",
        paragraphs: [
          "If you block YouTube completely you lose your lectures, so you turn the blocker off and the habit returns. A good setup keeps long videos available and shuts only the part that wastes time.",
        ],
      },
      {
        h2: "Block just the Shorts screen",
        paragraphs: [
          "In FocusX, the Shorts switch blocks the Shorts feed during a study session while normal videos play as usual. If you slip into Shorts you are sent back, and after a few tries a block screen shows how much of your session is left.",
        ],
        bullets: [
          "YouTube is not blocked as a whole app by default, because many students study from it.",
          "Shorts and Instagram Reels are switched on by default.",
          "You can add any other app to your block list in a minute.",
        ],
      },
      {
        h2: "Pair it with a plan",
        paragraphs: ["Pick the lecture you want to finish, set a 45 or 60 minute session, and let the timer hold you to it."],
      },
    ],
    faq: [
      { q: "Will lecture videos still play during a session?", a: "Yes. Only the Shorts feed is blocked, not normal YouTube videos." },
      { q: "Is the blocking always on?", a: "No. Blocking runs only while a focus session is running, and it pauses during breaks." },
    ],
    related: ["block-instagram-reels-while-studying", "pomodoro-study-timer-app", "jee-study-app-with-app-blocker"],
  },
  {
    slug: "jee-study-app-with-app-blocker",
    title: "JEE Preparation App with App Blocker, Timer & Planner",
    h1: "A JEE study app that blocks distractions and tracks your hours",
    description: "JEE Main and Advanced need long, uninterrupted study hours. See how an app blocker, focus timer, planner and AI study buddy help JEE aspirants stay consistent.",
    keywords: ["jee preparation app", "jee study timer", "app blocker for jee aspirants", "jee study planner", "jee focus app"],
    intro: "JEE preparation is a marathon of Physics, Chemistry and Maths. The students who do well are usually not the ones who study in one heroic burst, they are the ones who study every day without losing hours to the phone.",
    sections: [
      {
        h2: "Set a daily study goal and measure it",
        paragraphs: [
          "FocusX lets you choose a daily goal from 1 to 12 hours and shows how much real, focused time you completed. Only time inside focus sessions counts, so the number is honest.",
        ],
      },
      {
        h2: "Plan Physics, Chemistry and Maths blocks",
        paragraphs: [
          "Add each subject to the planner with a start time and length, repeat it daily or on weekdays, and get a notification at the exact start time. Subjects are shown as tags, and you can add your own, such as Mock Test or PYQs.",
        ],
        bullets: [
          "Focus timer, stopwatch or Pomodoro mode.",
          "Strict mode removes the “give up” button for serious sessions.",
          "Stats show your streak, focused hours and which apps stole your time.",
        ],
      },
      {
        h2: "Get unstuck with an AI study buddy",
        paragraphs: [
          "Buddy answers in English or Hinglish, helps you plan the day, and keeps you moving when you are tired. It stays on studying and does not write answers for your exams.",
        ],
      },
    ],
    faq: [
      { q: "Is FocusX only for JEE?", a: "No. It works for JEE, NEET, UPSC, board exams and college students. JEE is just one of the goals you can pick." },
      { q: "How much does it cost?", a: "There is a 3-day free trial. After that you pay a low monthly plan, shown on the pricing section of our home page." },
    ],
    related: ["neet-study-timer-and-planner", "pomodoro-study-timer-app", "block-instagram-reels-while-studying"],
  },
  {
    slug: "neet-study-timer-and-planner",
    title: "NEET Study Timer & Planner with App Blocking",
    h1: "NEET study timer, planner and distraction blocker",
    description: "A NEET study app that blocks Reels and Shorts, runs focus timers, plans Biology, Physics and Chemistry, and rewards your daily streak.",
    keywords: ["neet study app", "neet study timer", "neet planner app", "neet preparation focus", "app blocker for neet students"],
    intro: "NEET needs huge amounts of revision, especially in Biology. The challenge is not finding material, it is sitting with it for hours without picking up the phone.",
    sections: [
      {
        h2: "Revision works better with a streak",
        paragraphs: [
          "A day counts toward your FocusX streak when you finish at least one real study session. The streak turns “I will study later” into “I do not want to break my chain”.",
        ],
      },
      {
        h2: "Split your day into Biology, Physics and Chemistry",
        paragraphs: [
          "Create planner entries for each subject, choose how long and how often they repeat, and get a reminder at the exact start time. Blocked apps stay shut until the session ends.",
        ],
        bullets: ["Starter subjects are chosen from your exam, and you can add your own.", "Pomodoro mode gives you a short break between focus blocks.", "Screen-time stats show where the rest of the day went."],
      },
      {
        h2: "Keep parents in the loop, if you want",
        paragraphs: [
          "With the Parent plan, a parent can see how many minutes a student studied each day, without seeing subjects, notes or chats.",
        ],
      },
    ],
    faq: [
      { q: "Can I add my own subject?", a: "Yes. Tap the + Add chip in the planner or timer and type your own, for example Zoology or Mock Test." },
      { q: "Does it work offline?", a: "The timer, planner and blocking work on the phone. Sign-in, backup and the AI buddy need internet." },
    ],
    related: ["jee-study-app-with-app-blocker", "parental-control-app-for-studying", "pomodoro-study-timer-app"],
  },
  {
    slug: "upsc-preparation-focus-app",
    title: "UPSC Preparation Focus App: Timer, Planner & App Blocker",
    h1: "A focus app for UPSC and government exam preparation",
    description: "UPSC preparation takes many hours of deep reading. See how a focus timer, planner and app blocker help you protect long study blocks.",
    keywords: ["upsc preparation app", "upsc study timer", "focus app for upsc", "government exam study app", "app blocker upsc"],
    intro: "UPSC, SSC and other government exams reward steady, long-term effort. A single scrolling session can cost you the best reading hour of your day.",
    sections: [
      {
        h2: "Protect long reading blocks",
        paragraphs: [
          "Start a 60 or 90 minute session for GS, CSAT or your optional subject. Distracting apps are blocked while the timer runs, and a calm screen shows the time left if you try to open one.",
        ],
      },
      {
        h2: "Plan the week",
        paragraphs: ["Use the planner for daily reading, answer writing and revision. Set sessions to repeat on weekdays or every Monday and get a notification when they start."],
        bullets: ["Add your own subject tags such as Polity, History, Ethics or Current Affairs.", "See weekly and monthly focused hours in Stats."],
      },
    ],
    faq: [
      { q: "Can I add custom exams like GATE or SSC?", a: "Yes. On the exam screen pick + Add and type your own exam or course name." },
      { q: "Is there a Hindi version?", a: "Yes. Switch the language from the profile screen between English and Hindi." },
    ],
    related: ["pomodoro-study-timer-app", "how-to-stop-phone-addiction-while-studying", "jee-study-app-with-app-blocker"],
  },
  {
    slug: "pomodoro-study-timer-app",
    title: "Pomodoro Study Timer App for Students (with App Blocking)",
    h1: "A Pomodoro study timer that also blocks distracting apps",
    description: "Use the Pomodoro technique the easy way: a study timer for Android that runs focus and break cycles and blocks distracting apps during focus time.",
    keywords: ["pomodoro timer for students", "pomodoro study app", "study timer android", "focus timer app", "pomodoro app blocker"],
    intro: "The Pomodoro technique means working in short focused blocks with small breaks. It is simple, but only works if you really stay away from your phone during the block.",
    sections: [
      {
        h2: "How Pomodoro works",
        paragraphs: ["You study for a set time, take a short break, then repeat. The break is the reward, and the fixed block makes it easier to start."],
      },
      {
        h2: "Pomodoro with real blocking",
        paragraphs: ["In FocusX you can choose a normal timer, a stopwatch or Pomodoro. Blocked apps stay shut during focus time and open during the break, then lock again when the break ends."],
        bullets: ["Pick presets like 25, 45, 60 or 90 minutes.", "Strict mode removes the give-up option.", "A chime tells you when a session is done."],
      },
      {
        h2: "Track what you finish",
        paragraphs: ["Each finished session adds to your focused hours and your streak, so you can see progress at the end of the week."],
      },
    ],
    faq: [
      { q: "How long is a Pomodoro?", a: "The classic length is 25 minutes of focus, then a 5 minute break. In FocusX the Pomodoro mode uses a focus block followed by a 5 minute break." },
      { q: "Can I use it without blocking apps?", a: "Yes. Blocking works only if you allow the Accessibility permission. The timer works without it." },
    ],
    related: ["block-instagram-reels-while-studying", "jee-study-app-with-app-blocker", "how-to-stop-phone-addiction-while-studying"],
  },
  {
    slug: "parental-control-app-for-studying",
    title: "Parental Control App for Studying: See Your Child's Study Time",
    h1: "How parents can help children study without spying",
    description: "A study-focused parental control app for Android: add up to 3 children, see minutes studied each day, pause access and keep FocusX from being uninstalled.",
    keywords: ["parental control app for studying", "monitor child study time", "study tracker for parents", "app blocker for kids", "parent plan focus app"],
    intro: "Most parental control apps watch everything a child does, which damages trust. A study app can do something simpler: show a parent how long their child really studied, and nothing more.",
    sections: [
      {
        h2: "What a parent sees",
        paragraphs: ["On the Parent plan you can add up to 3 children on one subscription. For each child you see the minutes studied today and this week, and how many focus sessions they ran. You do not see their subjects, notes, chats or the apps they use."],
      },
      {
        h2: "Simple, one-time sign-in for the child",
        paragraphs: ["Each child signs in with a one-time code or by opening a link you share, with no phone number needed. The child uses your plan, so there is nothing for them to buy."],
        bullets: ["Pause or resume a child’s access with one switch.", "Make a new sign-in code if the phone changes.", "Get a one-time uninstall code when you want to allow removing the app."],
      },
      {
        h2: "Talk first, then set it up",
        paragraphs: ["Tools work best when the child understands them. Explain that the aim is more focused time, not surveillance, and agree on a daily goal together."],
      },
    ],
    faq: [
      { q: "Can a child delete the app?", a: "With the uninstall lock on, Android will not let the child uninstall FocusX until the parent gives a one-time code. It is a strong speed bump, not a guarantee, since a factory reset still removes it." },
      { q: "Do children pay?", a: "No. Children use the parent’s plan." },
    ],
    related: ["neet-study-timer-and-planner", "how-to-stop-phone-addiction-while-studying", "board-exam-study-planner-class-10-12"],
  },
  {
    slug: "how-to-stop-phone-addiction-while-studying",
    title: "How to Stop Phone Addiction While Studying: 7 Practical Steps",
    h1: "How to stop phone addiction while studying",
    description: "Seven practical steps to stop picking up your phone while studying, from blocking feeds to planning sessions, plus how an app blocker makes it automatic.",
    keywords: ["how to stop phone addiction while studying", "stop using phone while studying", "reduce screen time for students", "avoid distractions while studying", "study without phone"],
    intro: "If you reach for your phone every few minutes while studying, you are not weak. Apps are built by large teams to hold your attention. You beat them by changing the setup, not by trying harder.",
    sections: [
      {
        h2: "Seven steps that work",
        bullets: [
          "Decide your study blocks the night before and write them down.",
          "Study in fixed sessions of 25 to 60 minutes, with real breaks.",
          "Block the feeds that eat your time, such as Reels and Shorts.",
          "Keep the phone out of reach or in another room during a block.",
          "Turn off notifications from games and social apps.",
          "Track your focused hours so progress is visible.",
          "Reward yourself after each session, not during it.",
        ],
      },
      {
        h2: "Let an app make the choice for you",
        paragraphs: ["FocusX blocks the apps you choose while a session runs, shows a friendly screen if you try to open one, and records every finished session toward your streak and daily goal."],
      },
      {
        h2: "Check where your time goes",
        paragraphs: ["The Stats screen shows your top time-wasting apps, so you know exactly which ones to block first."],
      },
    ],
    faq: [
      { q: "Is it better to delete social apps?", a: "Deleting works for some people, but most reinstall within days. Blocking them only while you study is easier to keep up." },
      { q: "How long until it becomes a habit?", a: "It varies by person. A daily streak and a fixed study time make it easier to stay consistent." },
    ],
    related: ["block-instagram-reels-while-studying", "pomodoro-study-timer-app", "block-youtube-shorts-for-students"],
  },
  {
    slug: "board-exam-study-planner-class-10-12",
    title: "Board Exam Study Planner for Class 10 & 12 (with Focus Timer)",
    h1: "A study planner and focus timer for Class 10 and 12 board exams",
    description: "Plan your board exam preparation with a daily study planner, subject reminders, focus timer and app blocking. Made for Class 10 and 12 students in India.",
    keywords: ["board exam study planner", "class 10 study planner", "class 12 study timetable app", "cbse study app", "study timetable with reminders"],
    intro: "Board exams reward steady revision over months. A good plan only works if you actually follow it, which is hard with a phone on the desk.",
    sections: [
      {
        h2: "Build a simple daily timetable",
        paragraphs: ["Add your subjects, such as Maths, Science and English, to the planner with a start time and length. Repeat them daily, on weekdays or on one day each week, and FocusX notifies you exactly when each session starts."],
      },
      {
        h2: "Stay on task",
        bullets: ["Focus timer with app blocking while you study.", "Pomodoro mode with short breaks.", "Daily goal from 1 to 12 hours, tracked honestly.", "Hindi and English language support."],
      },
      {
        h2: "Parents can stay informed",
        paragraphs: ["If you choose, a parent can see how long you studied each day through the Parent plan, without seeing what you wrote or which apps you use."],
      },
    ],
    faq: [
      { q: "Does it work for CBSE and state boards?", a: "Yes. The planner and timer are not tied to any board. Add your own subjects and set your own schedule." },
      { q: "Is it free?", a: "You get a 3-day free trial. After that it is a low monthly plan." },
    ],
    related: ["parental-control-app-for-studying", "pomodoro-study-timer-app", "neet-study-timer-and-planner"],
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
