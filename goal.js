const goalCards = document.querySelectorAll(".goal-card");

const goalNames = {
  dsa: "DSA Prep",
  interview: "Interview Prep",
  notes: "Notes",
  language: "Language"
};
function handleGoalClick(event) {
  const card = event.currentTarget;

  const goalKey = card.dataset.goal;
  const goalName = goalNames[goalKey];

  localStorage.setItem("momentumGoal", goalKey);
  localStorage.setItem("momentumGoalName", goalName);

  window.location.href = "dashboard.html";
}

goalCards.forEach(function (card) {
  card.addEventListener("click", handleGoalClick);
});