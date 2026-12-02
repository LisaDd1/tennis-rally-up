const signupForm = document.getElementById("signup-form");
const nickname = document.getElementById("nickname");

signupForm.addEventListener("submit", saveProfile);

function saveProfile() {
  localStorage.setItem("nickname", nickname.value);
}