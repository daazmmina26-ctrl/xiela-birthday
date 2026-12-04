const $ = (s) => document.querySelector(s);
const screens = [...document.querySelectorAll(".screen")];
let current = 0;

function show(i) {
  screens[current].classList.remove("active");
  current = i;
  screens[i].classList.add("active");
  $("#progress").style.width = (i / (screens.length - 1)) * 100 + "%";
  window.scrollTo(0, 0);
}
document.querySelectorAll(".next").forEach((b) =>
  b.addEventListener("click", () => show(current + 1))
);

/* Falling stars */
function drop(symbol = "✨") {
  const el = document.createElement("span");
  el.className = "fall";
  el.textContent = symbol;
  el.style.left = Math.random() * 95 + "%";
  el.style.fontSize = 14 + Math.random() * 20 + "px";
  el.style.animationDuration = 3 + Math.random() * 4 + "s";
  el.addEventListener("animationend", () => el.remove());
  $("#sky").appendChild(el);
}
const party = () => {
  for (let i = 0; i < 60; i++) {
    setTimeout(() => drop(["⭐", "🪐", "💫", "✨"][i % 4]), i * 40);
  }
};
setInterval(() => { if (current < screens.length - 1 && !document.hidden) drop(); }, 900);

/* Birthday security: [question, answers, index of the right one (-1 = any)] */
const quiz = [
  ["Are you the one and only Xiela?", ["Obviously. There is no sequel", "No, just a random alien"], 0],
  ["Where does someone like you belong?", ["Among the stars", "In a boring spreadsheet"], 0],
  ["How much happiness do you deserve?", ["A polite amount", "The whole galaxy"], -1],
];
let q = 0;

function ask() {
  const [text, answers, right] = quiz[q];
  $("#question").textContent = text;
  $("#answers").innerHTML = "";
  answers.forEach((label, i) => {
    const b = document.createElement("button");
    b.className = "btn runaway";
    b.textContent = label;
    b.onclick = () => {
      if (right !== -1 && i !== right) {
        $("#guard").textContent = "🚓 Suspicious! The space police are watching you.";
        b.style.transform = `translate(${Math.random() * 60 - 30}px, ${Math.random() * 30}px) rotate(${Math.random() * 30 - 15}deg)`;
        return;
      }
      q++;
      if (q < quiz.length) {
        $("#guard").textContent = "✅ Correct. Hmm, very Xiela of you.";
        ask();
      } else {
        $("#question").textContent = "ACCESS GRANTED 🎉";
        $("#answers").innerHTML = "";
        $("#guard").textContent = "Identity confirmed. The stars have been waiting for you.";
        $("#gate-next").classList.remove("hidden");
        party();
      }
    };
    $("#answers").appendChild(b);
  });
}
ask();

/* Gifts */
const gifts = document.querySelectorAll(".gift");
gifts.forEach((g) =>
  g.addEventListener("click", () => {
    if (g.classList.contains("open")) return;
    g.classList.add("open");
    g.firstChild.textContent = "🎀";
    const p = document.createElement("p");
    p.textContent = g.dataset.msg;
    $("#gift-msgs").appendChild(p);
    drop("💫");
    if (document.querySelectorAll(".gift.open").length === gifts.length) {
      $("#gift-next").classList.remove("hidden");
    }
  })
);

/* Fortune machine */
const fortunes = [
  "You will say 'I'm going to sleep early'. The universe laughed. So did your phone.",
  "A great series will find you. You will say 'just one episode'. Liar.",
  "You will open the fridge three times expecting new food to appear. Stay strong.",
  "You will laugh so hard that no sound comes out, just a dying seal.",
  "People who truly appreciate you are on their way. Some are bringing snacks.",
  "One day this year you'll look around and realise you're genuinely happy.",
  "Something you thought you lost, your spark, will shine even brighter.",
  "You will say 'I'm not hungry', then eat everything. The stars saw that.",
  "This year you'll send a voice message so long it becomes a podcast.",
  "You will argue that you're not dramatic. Very dramatically.",
  "A day is coming when your heart feels light again.",
  "You will become the person little you would be so proud of.",
];
let last = -1;
$("#spin").addEventListener("click", () => {
  $("#spin").disabled = true;
  $("#orb").classList.add("spinning");
  $("#fortune").textContent = "Waking up the stars...";
  setTimeout(() => {
    let i;
    do { i = Math.floor(Math.random() * fortunes.length); } while (i === last);
    last = i;
    $("#fortune").textContent = fortunes[i];
    $("#orb").classList.remove("spinning");
    $("#spin").disabled = false;
    $("#spin").textContent = "Tell me more!";
    $("#fortune-next").classList.remove("hidden");
  }, 1200);
});

/* Cake */
const CANDLES = 5;
let lit = CANDLES;
function lightCandles() {
  lit = CANDLES;
  $("#candles").innerHTML = "";
  for (let i = 0; i < CANDLES; i++) {
    const c = document.createElement("button");
    c.className = "candle";
    c.setAttribute("aria-label", "Blow out candle " + (i + 1));
    c.innerHTML = '<span class="flame"></span><span class="stick"></span>';
    c.onclick = () => {
      c.disabled = true;
      c.classList.add("out");
      if (--lit === 0) {
        $("#cake-hint").textContent = "Wish sent. The universe heard you. 🌠";
        $("#cake-next").classList.remove("hidden");
        party();
      }
    };
    $("#candles").appendChild(c);
  }
}
lightCandles();

/* Restart */
$("#restart").addEventListener("click", () => location.reload());

/* Sparkle burst on every tap */
document.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  const box = button.getBoundingClientRect();
  const x = e.clientX || box.left + box.width / 2;
  const y = e.clientY || box.top + box.height / 2;
  for (let i = 0; i < 10; i++) {
    const s = document.createElement("span");
    s.className = "burst";
    s.textContent = ["✦", "✧", "⭐", "💫"][i % 4];
    s.style.left = x + "px";
    s.style.top = y + "px";
    const angle = (i / 10) * Math.PI * 2;
    s.style.setProperty("--x", Math.cos(angle) * 70 + "px");
    s.style.setProperty("--y", Math.sin(angle) * 70 + "px");
    s.addEventListener("animationend", () => s.remove());
    $("#sky").appendChild(s);
  }
});

/* Shooting stars */
setInterval(() => {
  if (document.hidden) return;
  const s = document.createElement("span");
  s.className = "shooting";
  s.style.top = Math.random() * 40 + "%";
  s.style.left = 40 + Math.random() * 60 + "%";
  s.addEventListener("animationend", () => s.remove());
  $("#sky").appendChild(s);
}, 3500);
