let score = 0;
document.getElementById("clickBtn").addEventListener("click", () => {
  score += 1;
  document.getElementById("score").textContent = "Score: " + score;
});
