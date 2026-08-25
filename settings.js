const sidebarItems = [
  { id: "dashboard", label: "Dashboard", icon: icons.home, type: "home" },
  { id: "notes", label: "Notes", icon: icons.notebook, type: "goal", goalKey: "notes" },
  { id: "dsa", label: "DSA Practice", icon: icons.code, type: "goal", goalKey: "dsa" },
  { id: "interview", label: "Interview Prep", icon: icons.briefcase, type: "goal", goalKey: "interview" },
  { id: "language", label: "Language", icon: icons.globe, type: "goal", goalKey: "language" },
  { id: "progress", label: "Progress", icon: icons.chart, type: "page", href: "progress.html" },
  { id: "resources", label: "Resources", icon: icons.book, type: "page", href: "resources.html" },
  { id: "settings", label: "Settings", icon: icons.gear, type: "page", href: "settings.html" }
];

const currentPage = "settings.html";

function renderSidebar() {
  const nav = document.getElementById("sidebarNav");
  nav.innerHTML = "";

  sidebarItems.forEach(function (item) {
    const isActive = item.type === "page" && item.href === currentPage;

    const link = document.createElement("button");
    link.className = "sidebar-link" + (isActive ? " active" : "");
    link.innerHTML = item.icon + "<span>" + item.label + "</span>";

    link.addEventListener("click", function () {
      if (item.type === "goal") {
        localStorage.setItem("momentumGoal", item.goalKey);
        localStorage.setItem("momentumGoalName", item.label);
        window.location.href = "dashboard.html";
      } else if (item.type === "home") {
        window.location.href = "dashboard.html";
      } else if (item.type === "page") {
        if (item.href !== currentPage) {
          window.location.href = item.href;
        }
      } else if (item.type === "placeholder") {
        alert(item.label + " — coming soon!");
      }
    });

    nav.appendChild(link);
  });
}

const nameInput = document.getElementById("nameInput");
const saveNameBtn = document.getElementById("saveNameBtn");

nameInput.value = localStorage.getItem("momentumUserName") || "";

function handleSaveName() {
  const value = nameInput.value.trim();

  if (value === "") return;

  localStorage.setItem("momentumUserName", value);
  alert("Name updated! It'll show up next time you visit the dashboard.");
}

saveNameBtn.addEventListener("click", handleSaveName);

const resetBtn = document.getElementById("resetBtn");

function handleResetProgress() {
  const confirmed = window.confirm(
    "This will erase all streaks, goals, and tasks across every track. This cannot be undone. Continue?"
  );

  if (!confirmed) return;

  const keysToRemove = [];

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);

    const isTrackDates = key.startsWith("momentumDates_");
    const isTrackGoals = key.startsWith("momentumGoalsList_");
    const isTrackTasks = key.startsWith("momentumPlanTasks_");

    if (isTrackDates || isTrackGoals || isTrackTasks) {
      keysToRemove.push(key);
    }
  }

  keysToRemove.forEach(function (key) {
    localStorage.removeItem(key);
  });

  alert("All progress has been reset.");
  window.location.href = "dashboard.html";
}

resetBtn.addEventListener("click", handleResetProgress);

renderSidebar();