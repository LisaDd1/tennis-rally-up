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

    myGames.appendChild(card);

  });

}