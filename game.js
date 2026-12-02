const CHERRY_SVG = `<svg viewBox="0 0 64 64" width="48" height="48">
  <path d="M30 28 Q30 10 40 6" stroke="#2e7d32" stroke-width="3" fill="none"/>
  <circle cx="22" cy="44" r="12" fill="#e53935"/>
  <circle cx="40" cy="48" r="12" fill="#c62828"/>
</svg>`;

const SEVEN_SVG = `<svg viewBox="0 0 64 64" width="48" height="48">
  <rect x="4" y="4" width="56" height="56" rx="8" fill="#f9a825"/>
  <text x="32" y="46" font-size="36" font-weight="bold" text-anchor="middle" fill="#4a148c">7</text>
</svg>`;

const GRAPE_SVG = `<svg viewBox="0 0 64 64" width="48" height="48">
  <path d="M34 20 Q34 8 44 4" stroke="#2e7d32" stroke-width="3" fill="none"/>
  <circle cx="26" cy="22" r="8" fill="#8e24aa"/>
  <circle cx="38" cy="22" r="8" fill="#8e24aa"/>
  <circle cx="20" cy="34" r="8" fill="#6a1b9a"/>
  <circle cx="32" cy="34" r="8" fill="#6a1b9a"/>
  <circle cx="44" cy="34" r="8" fill="#6a1b9a"/>
  <circle cx="26" cy="46" r="8" fill="#4a148c"/>
  <circle cx="38" cy="46" r="8" fill="#4a148c"/>
</svg>`;

const LEMON_SVG = `<svg viewBox="0 0 64 64" width="48" height="48">
  <ellipse cx="32" cy="32" rx="22" ry="16" fill="#fdd835"/>
  <ellipse cx="32" cy="32" rx="22" ry="16" fill="none" stroke="#f9a825" stroke-width="2"/>
</svg>`;

const BELL_SVG = `<svg viewBox="0 0 64 64" width="48" height="48">
  <path d="M32 8 a16 16 0 0 1 16 16 v10 a16 10 0 0 0 6 8 h-44 a16 10 0 0 0 6 -8 v-10 a16 16 0 0 1 16 -16 z" fill="#f9a825"/>
  <circle cx="32" cy="54" r="4" fill="#f9a825"/>
</svg>`;

const SYMBOLS = [CHERRY_SVG, SEVEN_SVG, GRAPE_SVG, LEMON_SVG, BELL_SVG];

const reels = [
  document.getElementById("reel0"),
  document.getElementById("reel1"),
  document.getElementById("reel2"),
];
const spinBtn = document.getElementById("spinBtn");
const winBanner = document.getElementById("winBanner");
const balanceEl = document.getElementById("balance");

let balance = 100;
const BET = 10;

function randomSymbol() {
  return SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
}

function setReel(reel, symbolSvg) {
  reel.innerHTML = symbolSvg;
}

function playTone(freq, durationMs) {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = freq;
  osc.connect(gain);
  gain.connect(ctx.destination);
  gain.gain.setValueAtTime(0.2, ctx.currentTime);
  osc.start();
  osc.stop(ctx.currentTime + durationMs / 1000);
  setTimeout(() => ctx.close(), durationMs + 100);
}

function spin() {
  winBanner.style.display = "none";
  spinBtn.disabled = true;
  balance -= BET;
  balanceEl.textContent = "Balance: " + balance;

  reels.forEach((reel) => reel.classList.add("spinning"));

  const spinInterval = setInterval(() => {
    reels.forEach((reel) => setReel(reel, randomSymbol()));
  }, 80);
  playTone(440, 1500);

  setTimeout(() => {
    clearInterval(spinInterval);
    reels.forEach((reel) => reel.classList.remove("spinning"));

    const win = Math.random() < 0.5;
    const finalSymbols = win
      ? [CHERRY_SVG, CHERRY_SVG, CHERRY_SVG]
      : [randomSymbol(), randomSymbol(), randomSymbol()];
    reels.forEach((reel, i) => setReel(reel, finalSymbols[i]));

    if (win) {
      balance += 50;
      balanceEl.textContent = "Balance: " + balance;
      winBanner.style.display = "block";
      playTone(880, 400);
    }
    spinBtn.disabled = false;
  }, 1500);
}

spinBtn.addEventListener("click", spin);
winBanner.addEventListener("click", () => {
  winBanner.style.display = "none";
});

setReel(reels[0], CHERRY_SVG);
setReel(reels[1], SEVEN_SVG);
setReel(reels[2], GRAPE_SVG);
