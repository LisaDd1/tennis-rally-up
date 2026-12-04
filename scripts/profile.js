const confirmOverlay = document.getElementById("confirm-overlay");
const stayBtn = document.getElementById("stay-btn");
const leaveConfirmBtn = document.getElementById("leave-confirm-btn");

let selectedGame;

stayBtn.addEventListener("click", closeConfirm);

function closeConfirm() {
  confirmOverlay.style.display = "none";
}

const myGames = document.getElementById("my-games");

const savedGames = JSON.parse(localStorage.getItem("savedGames"));

if (savedGames != null && savedGames.length > 0) {

  myGames.innerHTML = "";

  savedGames.forEach(function(game) {

    const card = document.createElement("article");

    card.className = "game-card";

    const heading = document.createElement("h3");
    heading.textContent = "🎾 My Posted Game";
    card.appendChild(heading);

    const details = [
      game.date,
      game.time,
      "📍 " + game.location,
      "Level: " + game.level,
      "Partner Preference: " + game.preference
    ];

    details.forEach(function(detail) {
      const p = document.createElement("p");
      p.textContent = detail;
      card.appendChild(p);
    });

const cancelBtn = document.createElement("button");

cancelBtn.className = "button";
cancelBtn.textContent = "Cancel Game";

card.appendChild(cancelBtn);

cancelBtn.addEventListener("click", cancelGame);

function cancelGame() {

  selectedGame = game;

  cancelOverlay.style.display = "flex";

}
    myGames.appendChild(card);

  });

}
const myMatchedGames = document.getElementById("matched-games");

const matchedGames = JSON.parse(localStorage.getItem("matchedGames"));

if (matchedGames != null && matchedGames.length > 0) {

  myMatchedGames.innerHTML = "";

  matchedGames.forEach(function(game) {

    const card = document.createElement("article");

    card.className = "game-card";

    const heading = document.createElement("h3");
    heading.textContent = "🎾 " + game.name;
    card.appendChild(heading);

    const details = [
      game.date,
      game.time,
      "📍 " + game.location,
      "Level: " + game.level,
      "Partner Preference: " + game.preference
    ];

    details.forEach(function(detail) {
      const p = document.createElement("p");
      p.textContent = detail;
      card.appendChild(p);
    });

    const leaveBtn = document.createElement("button");

leaveBtn.className = "button";
leaveBtn.textContent = "Leave Game";

card.appendChild(leaveBtn);

leaveBtn.addEventListener("click", leaveGame);

    function leaveGame() {

      selectedGame = game;

      confirmOverlay.style.display = "flex";

    }

    myMatchedGames.appendChild(card);

  });

}

leaveConfirmBtn.addEventListener("click", confirmLeave);

function confirmLeave() {

  const remainingGames = [];

  matchedGames.forEach(function(item) {

    if (item != selectedGame) {
      remainingGames.push(item);
    }

  });

  localStorage.setItem("matchedGames", JSON.stringify(remainingGames));

  window.location.href = "profile.html";

}
const cancelOverlay = document.getElementById("cancel-overlay");
const keepBtn = document.getElementById("keep-btn");
const cancelConfirmBtn = document.getElementById("cancel-confirm-btn");

keepBtn.addEventListener("click", closeCancel);

function closeCancel() {
  cancelOverlay.style.display = "none";
}

cancelConfirmBtn.addEventListener("click", confirmCancel);

function confirmCancel() {

  const remainingGames = [];

  savedGames.forEach(function(item) {

    if (item != selectedGame) {
      remainingGames.push(item);
    }

  });

  localStorage.setItem("savedGames", JSON.stringify(remainingGames));

  window.location.href = "profile.html";

}
const profileForm = document.getElementById("profile-form");
const profileOverlay = document.getElementById("profile-overlay");
const profileOkBtn = document.getElementById("profile-ok-btn");

profileForm.addEventListener("submit", saveProfile);

function saveProfile(event) {
    event.preventDefault();
    profileOverlay.style.display = "flex";
}

profileOkBtn.addEventListener("click", closeProfile);

function closeProfile() {
    profileOverlay.style.display = "none";
}