const startBtn = document.getElementById("start-btn");

startBtn.addEventListener("click", startGame);

function startGame(event) {
  event.preventDefault();

  document.body.style.opacity = "0";

  setTimeout(goToGame, 600);
}

function goToGame() {
  window.location.href = "find-game.html";
}