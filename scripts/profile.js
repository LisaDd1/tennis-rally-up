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

  const remainingGames = [];

  savedGames.forEach(function(item) {

    if (item != game) {
      remainingGames.push(item);
    }

  });

  localStorage.setItem("savedGames", JSON.stringify(remainingGames));

  window.location.href = "profile.html";

}
    myGames.appendChild(card);

  });

}