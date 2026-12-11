/* SmackDog Messenger 4.1 (BETA) — jizz responsibly. */
"use strict";

const USER = "urmomathotmaildotcom_64473";
const ORIGINAL_TITLE = document.title;
const JIZZ_KEY = "smackdog.jizzes";
const FIRST_KEY = "smackdog.firstjizz";
const VISITS_KEY = "smackdog.visits";
const GUESTBOOK_KEY = "smackdog.guestbook";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- tiny helpers (localStorage can throw in private mode) ---------- */

const store = {
  get(key) {
    try { return window.localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { window.localStorage.setItem(key, value); } catch { /* whatever */ }
  },
};

const readNumber = (key) => Number(store.get(key)) || 0;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* ---------- the thread ---------- */

const thread = document.getElementById("thread");
const typing = document.getElementById("typing");

function scrollThread() {
  thread.scrollTop = thread.scrollHeight;
}

function addLine(node) {
  thread.insertBefore(node, typing);
  scrollThread();
}

function sysLine(text) {
  addLine(el("p", "sys", text));
}

function sayLine(who, text, whoClass) {
  const p = el("p", "say");
  const name = el("b", "who " + whoClass, who + " says:");
  p.appendChild(name);
  p.appendChild(document.createTextNode(" " + text));
  addLine(p);
}

const sayRevolut = (text) => sayLine("revolut", text, "revolut");
const sayYou = (text) => sayLine(USER, text, "you");

/* ---------- revolut's canned despair ---------- */

const JIZZ_ESCALATION = [
  ["wat.", "sir. SIR. this is a BANK.", "please do NOT jizz the security team. this is a SECUR ALART."],
  ["we have suspended the acount of 'urmom' in retaliation.", "2 unsuspend it: click the link. it is MORE secure now. we jizz-proofed it."],
  ["the mumbai security office has been jizzed again.", "morale is at an all time low. HR has been notified (in india)."],
  ["ok. that is 4 jizzes.", "we are legally permitted 2 jizz back now. but we wont. becuse we r a serious fintech.", "...we wont."],
  ["[AUTO-RESPONDER] the jizz inbox is FULL.", "ur acount is now TRIPLE suspended. congratz urself."],
  ["pleas stop. our servers cannot handle this much jizz.", "(the servers are in india. they felt that one.)"],
];

const NORMAL_REPLIES = [
  "i did not receve that. pleas use the SECURE LINK.",
  "custmer service cannot read non-jizz mesages at this time.",
  "have u considered clicking the link? it is free.",
  "this conversation is recorded 4 quality assurance. the quality is low.",
];

let normalIdx = 0;

/* one queue so overlapping jizzes still read in order */
let replyQueue = Promise.resolve();

function respond(lines) {
  replyQueue = replyQueue.then(
    () =>
      new Promise((done) => {
        let i = 0;
        const next = () => {
          if (i >= lines.length) {
            done();
            return;
          }
          typing.hidden = false;
          scrollThread();
          window.setTimeout(() => {
            typing.hidden = true;
            sayRevolut(lines[i++]);
            next();
          }, 700);
        };
        next();
      }),
  );
}

/* ---------- counters ---------- */

let jizzes = readNumber(JIZZ_KEY);

function updateCounters() {
  document.getElementById("total-jizzes").textContent =
    "TOTAL JIZZES DELIVERED: " + jizzes;
  document.getElementById("you-count").textContent = String(jizzes);
}

/* ---------- jizz ---------- */

const DROPLETS = ["*", "~", ".", "'", "+", "·"];

function jizz(target) {
  if (reducedMotion.matches) return;
  const layer = el("div");
  layer.id = "jizz-layer";
  for (let i = 0; i < 28; i++) {
    const d = el("span", "droplet", DROPLETS[Math.floor(Math.random() * DROPLETS.length)]);
    d.style.setProperty("--x", Math.random() * 100 + "%");
    d.style.setProperty("--dur", 0.7 + Math.random() * 0.8 + "s");
    d.style.setProperty("--delay", Math.random() * 0.6 + "s");
    d.style.setProperty("--size", 12 + Math.random() * 22 + "px");
    layer.appendChild(d);
  }
  layer.appendChild(el("p", "splat-text", "SPLAT!!! U JIZZED " + target + "!!!1"));
  document.body.appendChild(layer);
  window.setTimeout(() => layer.remove(), 1800);
}

function titleFlash() {
  document.title = "U JIZZED REVOLUT!!!1";
  window.setTimeout(() => {
    document.title = ORIGINAL_TITLE;
  }, 1200);
}

/* ---------- jizzing ---------- */

const firstJizzDialog = document.getElementById("first-jizz");

function jizzCounted() {
  jizzes++;
  store.set(JIZZ_KEY, String(jizzes));
  updateCounters();
  return jizzes;
}

function jizzRevolut(message) {
  if (message) sayYou(message);
  const total = jizzCounted();
  sysLine("*** u jizzed revolut!!!1 (total delivered: " + total + ") ***");
  jizz("revolut");
  titleFlash();
  if (!store.get(FIRST_KEY)) {
    store.set(FIRST_KEY, "1");
    document.getElementById("dialog-count").textContent = String(total);
    firstJizzDialog.showModal();
  }
  const idx = total <= JIZZ_ESCALATION.length ? total - 1 : 5 + (total % 2);
  respond(JIZZ_ESCALATION[idx]);
}

document.getElementById("composer").addEventListener("submit", (e) => {
  e.preventDefault();
  const box = document.getElementById("message");
  jizzRevolut(box.value.trim());
  box.value = "";
});

document.getElementById("send-normal").addEventListener("click", () => {
  const box = document.getElementById("message");
  const text = box.value.trim();
  if (!text) {
    sysLine("(type sumthing first… or just JIZZ!!!)");
    return;
  }
  sayYou(text);
  box.value = "";
  respond([NORMAL_REPLIES[normalIdx++ % NORMAL_REPLIES.length]]);
});

/* the YES / NO trap — there is no right answer */
document.getElementById("btn-yes").addEventListener("click", () => {
  respond([
    "thank u for confirming the login from india.",
    "wait. that is NOT how verificaton works. u have made it worse.",
    "the acount will now b suspended FASTER. pls click the link.",
  ]);
});

document.getElementById("btn-no").addEventListener("click", () => {
  respond([
    "INCORRECT. custmer verificaton failed.",
    "the ONLY secure answer is the LINK: www.revolut-secure-login-verify-auth-india.real-deal-definitely.info/urmom",
  ]);
});

/* buddy-list quick jizzes */
document.querySelectorAll(".quickjizz").forEach((btn) => {
  btn.addEventListener("click", () => {
    const buddy = btn.dataset.buddy;
    jizzCounted();
    if (buddy === "revolut") {
      sysLine("*** u jizzed revolut AGAIN, from the buddy list!!!1 ***");
      respond(["we can SEE u. why did u jizz us from the buddy list.", "the buddy list was suposed 2 b neutral ground."]);
      return;
    }
    sysLine("*** u jizzed " + buddy + " from across the room!!1 ***");
  });
});

document.getElementById("new-jizz").addEventListener("click", () => {
  document.getElementById("message").focus();
});

/* ---------- guestbook ---------- */

function loadGuestbook() {
  let entries = [];
  try {
    entries = JSON.parse(store.get(GUESTBOOK_KEY) || "[]");
    if (!Array.isArray(entries)) entries = [];
  } catch {
    entries = [];
  }
  return entries;
}

function saveGuestbookEntry(entry) {
  const entries = loadGuestbook();
  entries.unshift(entry);
  store.set(GUESTBOOK_KEY, JSON.stringify(entries));
}

document.getElementById("guestbook-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("gb-name").value.trim();
  const msg = document.getElementById("gb-msg").value.trim();
  if (!name || !msg) return;
  const li = el("li");
  li.appendChild(el("b", null, name));
  li.appendChild(document.createTextNode(" — " + msg));
  const list = document.getElementById("guestbook-entries");
  list.insertBefore(li, list.firstChild);
  saveGuestbookEntry({ name, msg });
  document.getElementById("gb-msg").value = "";
});

/* render stored entries under the seeded ones */
(function renderGuestbook() {
  const list = document.getElementById("guestbook-entries");
  loadGuestbook().forEach((entry) => {
    const li = el("li");
    li.appendChild(el("b", null, entry.name || "anon"));
    li.appendChild(document.createTextNode(" — " + (entry.msg || "")));
    list.insertBefore(li, list.firstChild);
  });
})();

/* ---------- hit counter (reload-farmable, as tradition demands) ---------- */

(function hitCounter() {
  const visits = readNumber(VISITS_KEY) + 1;
  store.set(VISITS_KEY, String(visits));
  document.getElementById("visitor-count").textContent = String(
    42069 + visits,
  ).padStart(7, "0");
})();

/* ---------- smackdog_theme.mid — square-wave banger ---------- */

const MELODY = [330, 392, 440, 392, 494, 440, 392, 330, 294, 330, 247, 294];
const playButton = document.getElementById("play-mid");
let audioCtx = null;
let midiTimer = null;
let noteIdx = 0;
let playing = false;

function stopMidi() {
  playing = false;
  if (midiTimer) window.clearTimeout(midiTimer);
  midiTimer = null;
  playButton.textContent = "▶ PLAY";
  playButton.setAttribute("aria-pressed", "false");
}

function playMidi() {
  const freq = MELODY[noteIdx++ % MELODY.length];
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "square";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.14);
  osc.connect(gain).connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.16);
  midiTimer = window.setTimeout(playMidi, 150);
}

playButton.addEventListener("click", () => {
  if (playing) {
    stopMidi();
    return;
  }
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    audioCtx.resume();
  } catch {
    return; /* no midi 4 u */
  }
  playing = true;
  playButton.textContent = "■ STOP";
  playButton.setAttribute("aria-pressed", "true");
  playMidi();
});

/* ---------- boot ---------- */

updateCounters();
scrollThread();
