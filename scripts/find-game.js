// Emily
const matchbtn = document.getElementById("match-btn");
const gamecard = document.getElementById("game-card1");

matchbtn.addEventListener("click", matchGame);

function matchGame() {
  matchbtn.textContent = "✓ Matched!";

  setTimeout(fadeGame, 1000);
}

function fadeGame() {
  gamecard.style.opacity = "0";

  setTimeout(hideGame, 800);
}

function hideGame() {
  gamecard.style.display = "none";
}
// James
const matchbtn2 = document.getElementById("match-btn2");
const gamecard2 = document.getElementById("game-card2");

matchbtn2.addEventListener("click", matchGame2);

function matchGame2() {
  matchbtn2.textContent = "✓ Matched!";
  setTimeout(fadeGame2, 1000);
}

function fadeGame2() {
  gamecard2.style.opacity = "0";
  setTimeout(hideGame2, 800);
}

function hideGame2() {
  gamecard2.style.display = "none";
}

// Sarah
const matchbtn3 = document.getElementById("match-btn3");
const gamecard3 = document.getElementById("game-card3");

matchbtn3.addEventListener("click", matchGame3);

function matchGame3() {
  matchbtn3.textContent = "✓ Matched!";
  setTimeout(fadeGame3, 1000);
}

function fadeGame3() {
  gamecard3.style.opacity = "0";
  setTimeout(hideGame3, 800);
}

function hideGame3() {
  gamecard3.style.display = "none";
}