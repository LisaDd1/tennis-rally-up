// Game Data

const gameData = [
  {
    name: "Emily",
    date: "2026-12-09",
    time: "2:00 PM - 4:00 PM",
    startTime: "14:00",
    endTime: "16:00",
    location: "Amory Playground",
    area: "Brookline",
    courtType: "Outdoor",
    courtFee: "Free",
    level: "Intermediate",
    preference: "Female"
  },
  {
    name: "James",
    date: "2026-12-18",
    time: "10:00 AM - 12:00 PM",
    startTime: "10:00",
    endTime: "12:00",
    location: "Boston Common",
    area: "Downtown Boston",
    courtType: "Outdoor",
    courtFee: "Free",
    level: "Advanced",
    preference: "No Preference"
  },
  {
    name: "Sarah",
    date: "2026-12-23",
    time: "3:00 PM - 5:00 PM",
    startTime: "15:00",
    endTime: "17:00",    
    location: "Magazine Beach",
    area: "Cambridge",
    courtType: "Indoor",
    courtFee: "Paid",
    level: "Beginner",
    preference: "No Preference"
  }
];

const savedGames = JSON.parse(localStorage.getItem("savedGames"));

if (savedGames != null) {

  savedGames.forEach(function(game) {
    gameData.push(game);
  });

}
console.log(gameData);

const gameList = document.getElementById("game-list");

const filterbtn = document.getElementById("filter-btn");
const level = document.getElementById("level");
const locationInput = document.getElementById("location");
const date = document.getElementById("date");
const time = document.getElementById("time");
const gender = document.getElementById("gender");
const courtType = document.getElementById("court-type");
const courtFee = document.getElementById("court-fee");

let matchedGames = JSON.parse(localStorage.getItem("matchedGames"));

if (matchedGames == null) {
  matchedGames = [];
}

gameData.forEach(function(game) {

  const card = document.createElement("article");

  card.className = "game-card";

  card.innerHTML = `
    <div class="game-card-header">
  <h3>🎾 ${game.name}</h3>

  <div class="court-tags">
    <span>${game.courtType || "Not specified"}</span>
    <span>${game.courtFee || "Not specified"}</span>
  </div>
</div>
    <p>${game.date}</p>
    <p>${game.time}</p>
    <p>📍 ${game.location}</p>
    <p>Area: ${game.area}</p>
    <p>Level: ${game.level}</p>
    <p>Partner Preference: ${game.preference}</p>
  `;

  const matchbtn = document.createElement("button");

  matchbtn.className = "button";
  matchbtn.textContent = "Match";

  card.appendChild(matchbtn);
  gameList.appendChild(card);

  matchedGames.forEach(function(matchedGame) {

  if (JSON.stringify(matchedGame) == JSON.stringify(game)) {

    matchbtn.textContent = "✓ Matched!";
    card.style.display = "none";

  }

});

  matchbtn.addEventListener("click", matchGame);

  function matchGame() {

  if (matchbtn.textContent == "Match") {

    let matchedGames = JSON.parse(localStorage.getItem("matchedGames"));

    if (matchedGames == null) {
      matchedGames = [];
    }

    matchedGames.push(game);

    localStorage.setItem("matchedGames", JSON.stringify(matchedGames));

    matchbtn.textContent = "✓ Matched!";
    setTimeout(fadeGame, 1000);

  }
}

  function fadeGame() {
    card.style.opacity = "0";
    setTimeout(hideGame, 800);
  }

  function hideGame() {
    card.style.display = "none";
  }
filterbtn.addEventListener("click", filterGames);

function filterGames() {

if ((level.value == "All Levels" || level.value == game.level) &&
    (locationInput.value == "All Areas" || locationInput.value == game.area) &&
    (date.value == "" || date.value == game.date) &&
    (time.value == "" || (time.value >= game.startTime && time.value <= game.endTime)) &&
    (gender.value == "No Preference" || gender.value == game.preference || game.preference == "No Preference") &&
    (courtType.value == "All" || courtType.value == game.courtType) &&
    (courtFee.value == "All" || courtFee.value == game.courtFee) &&
    matchbtn.textContent == "Match") {

    card.style.display = "";

  } else {

    card.style.display = "none";

  }

}
});

// Clear Filters
const clearbtn = document.getElementById("clear-btn");

clearbtn.addEventListener("click", clearFilters);

function clearFilters() {
  date.value = "";
  time.value = "";
  locationInput.value = "All Areas";
  level.value = "All Levels";
  gender.value = "No Preference";
  courtType.value = "All";
  courtFee.value = "All";

  filterbtn.click();
}