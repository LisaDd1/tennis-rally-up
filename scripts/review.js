const reviewForm = document.getElementById("review-form");

const reviewOverlay = document.getElementById("review-overlay");

reviewForm.addEventListener("submit", submitReview);

function submitReview(event) {

  event.preventDefault();

  reviewOverlay.style.display = "flex";

}