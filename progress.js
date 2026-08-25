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

const currentPage = "progress.html";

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

function renderProgressGrid() {
  const grid = document.getElementById("progressGrid");
  grid.innerHTML = "";

  allTracks.forEach(function (track) {
    const dates = loadCompletedDates(track.key);

    const currentStreak = getCurrentStreak(dates);
    const bestStreak = getBestStreak(dates);
    const totalDays = getTotalDaysThisWeek(dates);
    const percent = Math.round((totalDays / 7) * 100);

    const card = document.createElement("div");
    card.className = "track-progress-card";

    card.innerHTML = `
      <div class="track-progress-header">
        <div class="track-icon-circle">${track.icon}</div>
        <span class="track-progress-name">${track.name}</span>
      </div>

      <div class="track-stats-row">
        <div class="track-stat">
          <span class="track-stat-value">${currentStreak}</span>
          <span class="track-stat-label">Current streak</span>
        </div>
        <div class="track-stat">
          <span class="track-stat-value">${bestStreak}</span>
          <span class="track-stat-label">Best streak</span>
        </div>
        <div class="track-stat">
          <span class="track-stat-value">${totalDays}/7</span>
          <span class="track-stat-label">This week</span>
        </div>
      </div>

      <div class="track-progress-track">
        <div class="track-progress-fill" style="width: ${percent}%"></div>
      </div>
      <p class="track-progress-caption">${percent}% of this week logged</p>
    `;

    grid.appendChild(card);
  });
}

renderSidebar();
renderProgressGrid();