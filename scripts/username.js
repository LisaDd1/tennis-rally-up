const username = document.getElementById("username");
const nickname = localStorage.getItem("nickname");

if (nickname) {
  username.textContent = nickname;
}