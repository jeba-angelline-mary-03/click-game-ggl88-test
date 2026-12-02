const SYMBOLS = [
  { label: "CHERRY", color: "#c62828" },
  { label: "SEVEN", color: "#f9a825" },
  { label: "GRAPE", color: "#6a1b9a" },
  { label: "LEMON", color: "#fbc02d" },
  { label: "BELL", color: "#ef6c00" },
];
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

function setReel(reel, symbol) {
  reel.textContent = symbol.label;
  reel.style.background = symbol.color;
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
      ? [SYMBOLS[0], SYMBOLS[0], SYMBOLS[0]]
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
