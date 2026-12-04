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
  ["Are you Xiela?", ["Yes, obviously", "No"], 0],
  ["Where do you belong?", ["Among the stars", "In a boring spreadsheet"], 0],
  ["How much cake do you deserve?", ["One slice", "The whole cake"], -1],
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
        $("#guard").textContent = "🚓 Suspicious answer! The space police are watching.";
        b.style.transform = `translate(${Math.random() * 60 - 30}px, ${Math.random() * 30}px) rotate(${Math.random() * 30 - 15}deg)`;
        return;
      }
      q++;
      if (q < quiz.length) {
        $("#guard").textContent = "✅ Accepted. Suspiciously well done.";
        ask();
      } else {
        $("#question").textContent = "ACCESS GRANTED 🎉";
        $("#answers").innerHTML = "";
        $("#guard").textContent = "Identity confirmed: 100% birthday person.";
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
  "A great series will find you. You will say 'just one more episode'. You will lie.",
  "An exciting opportunity is on its way. Wear something that makes you feel brave.",
  "The planets agree: dessert is in your near future. Accept your destiny.",
  "You will laugh so hard that no sound comes out.",
  "People who truly appreciate you are heading your way.",
  "You will win an argument. Possibly against a vending machine.",
  "Something you've been hoping for will take a happy step closer.",
];
let last = -1;
$("#spin").addEventListener("click", () => {
  $("#spin").disabled = true;
  $("#orb").classList.add("spinning");
  $("#fortune").textContent = "Consulting the stars...";
  setTimeout(() => {
    let i;
    do { i = Math.floor(Math.random() * fortunes.length); } while (i === last);
    last = i;
    $("#fortune").textContent = fortunes[i];
    $("#orb").classList.remove("spinning");
    $("#spin").disabled = false;
    $("#spin").textContent = "Another one!";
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
    c.innerHTML = '<span class="flame">🔥</span><span class="stick"></span>';
    c.onclick = () => {
      c.disabled = true;
      c.querySelector(".flame").textContent = "💨";
      if (--lit === 0) {
        $("#cake-hint").textContent = "Wish sent! 🌠";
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
