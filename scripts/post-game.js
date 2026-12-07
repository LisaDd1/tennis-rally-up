const postForm = document.getElementById("post-form");
const nickname = document.getElementById("nickname");

const date = document.getElementById("date");
const startTime = document.getElementById("start-time");
const endTime = document.getElementById("end-time");
const level = document.getElementById("level");
const locationInput = document.getElementById("location");
const preference = document.getElementById("preference");
const note = document.getElementById("note");
const area = document.getElementById("area");
const courtType = document.getElementById("court-type");
const courtFee = document.getElementById("court-fee");
const postOverlay = document.getElementById("post-overlay");

postForm.addEventListener("submit", postGame);

function postGame(event) {

  event.preventDefault();

  const newGame = {
    name: nickname.value,
    date: date.value,
    time: startTime.value + " - " + endTime.value,
    startTime: startTime.value,
    endTime: endTime.value,
    location: locationInput.value,
    level: level.value,
    preference: preference.value,
    note: note.value,
    area: area.value,
    courtType: courtType.value,
    courtFee: courtFee.value,
  };

  console.log(newGame);

  let savedGames = JSON.parse(localStorage.getItem("savedGames"));

if (savedGames == null) {
  savedGames = [];
}

savedGames.push(newGame);

localStorage.setItem("savedGames", JSON.stringify(savedGames));

postOverlay.style.display = "flex";
}