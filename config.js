// ====================================================================
// Teacher Dashboard — Configuration
// This folder is deployed SEPARATELY from the student game, so students
// never see this file or the password in it.
// ====================================================================

// 1. DASHBOARD PASSWORD — change this before you deploy!
//    Google sign-in didn't work reliably, so this dashboard is back to a single
//    shared password, checked in the browser (see the login screen at the top
//    of index.html). It is not a strong security boundary — anyone with this
//    password, or with the raw Firestore project config, can read and write
//    the class data (see FIRESTORE-RULES.txt for what's still protected without
//    a signed-in identity). Good enough for a classroom tool; not for anything
//    more sensitive.
const TEACHER_PASSWORD = "3333";

// 1b. Unused since the Google sign-in gate was removed. Left here (commented)
//     in case Google SSO is ever revisited — see GOOGLE-SSO-SETUP.md.
// const ALLOWED_DOMAIN = "scas.nsw.edu.au";
// const TEACHER_EMAILS = [
//   "d.robertson@scas.nsw.edu.au",
// ];

// 2. Link to the student game (shown as a button in the dashboard).
//    Leave "" to hide the button.
const STUDENT_SITE_URL = "https://drobertson3.github.io/BST-Quiz-2027/";

// 2b. CLASSES — must match the student game's config.js.
const CLASSES = ["SWA", "DJK"];

// 2c. AI MARKING ASSISTANT — paste your Anthropic API key to have the AI suggest
//     a mark and feedback for each submitted answer. You approve or override every
//     mark before students see it. Leave "" to mark entirely by hand.
const AI_CONFIG = {
  apiKey: "",                              // paste your key here — starts with sk-ant-
  model: "claude-haiku-4-5-20251001",      // cheapest, plenty good for marking
  // model: "claude-sonnet-5",             // ~2x the cost, a bit more precise on 5–6 mark answers
};

// 3. FIREBASE — must be the SAME project as the student game's config.js.
  // TODO 2027: create a NEW Firebase project (e.g. "bst-quiz-2027") and paste its
  // web-app config here. Leave apiKey "" to run in device-only practice mode.
  // Must be IDENTICAL in quiz-game/config.js and quiz-teacher/config.js.
const firebaseConfig = {
  apiKey: "AIzaSyA53gbhmGeS5jw2do7P1Wl_IPwGnUxHBUM",
  authDomain: "bst-quiz-2027.firebaseapp.com",
  projectId: "bst-quiz-2027",
  storageBucket: "bst-quiz-2027.firebasestorage.app",
  messagingSenderId: "1023708789108",
  appId: "1:1023708789108:web:c3b47521c3a2e1b49ed421"
};
