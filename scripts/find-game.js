// Game Data

const gameData = [
  {
    name: "Emily",
    date: "2026-11-28",
    time: "2:00 PM - 4:00 PM",
    location: "Amory Playground",
    level: "Intermediate",
    preference: "Female"
  },
  {
    name: "James",
    date: "2026-11-29",
    time: "10:00 AM - 12:00 PM",
    location: "Boston Common",
    level: "Advanced",
    preference: "No Preference"
  },
  {
    name: "Sarah",
    date: "2026-11-29",
    time: "3:00 PM - 5:00 PM",
    location: "Magazine Beach",
    level: "Beginner",
    preference: "Male"
  }
];

console.log(gameData);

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

// Filters

const filterbtn = document.getElementById("filter-btn");
const level = document.getElementById("level");
const locationInput = document.getElementById("location");
const date = document.getElementById("date");

filterbtn.addEventListener("click", filterGames);

function filterGames() {

  // Emily
  if ((level.value == "All Levels" || level.value == "Intermediate") &&
      (locationInput.value == "" || locationInput.value == "Amory Playground")) {
    gamecard.style.display = "";
  } else {
    gamecard.style.display = "none";
  }

  // James
  if ((level.value == "All Levels" || level.value == "Advanced") &&
      (locationInput.value == "" || locationInput.value == "Boston Common")) {
    gamecard2.style.display = "";
  } else {
    gamecard2.style.display = "none";
  }

  // Sarah
  if ((level.value == "All Levels" || level.value == "Beginner") &&
      (locationInput.value == "" || locationInput.value == "Magazine Beach")) {
    gamecard3.style.display = "";
  } else {
    gamecard3.style.display = "none";
  }

  // Keep matched games hidden
  if (gamecard.style.opacity == "0") {
    gamecard.style.display = "none";
  }

  if (gamecard2.style.opacity == "0") {
    gamecard2.style.display = "none";
  }

  if (gamecard3.style.opacity == "0") {
    gamecard3.style.display = "none";
  }
}