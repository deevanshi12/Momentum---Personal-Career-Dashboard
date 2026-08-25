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

const currentPage = "resources.html";

const resourcesData = [
  { id: 1, title: "NeetCode 150", description: "Curated DSA problem list with video explanations.", url: "https://neetcode.io/", category: "dsa" },
  { id: 2, title: "LeetCode", description: "Practice coding problems for interviews and DSA.", url: "https://leetcode.com/", category: "dsa" },
  { id: 3, title: "Pramp", description: "Free mock interview practice with real people.", url: "https://www.pramp.com/", category: "interview" },
  { id: 4, title: "Glassdoor Interview Qs", description: "Real interview questions shared by candidates.", url: "https://www.glassdoor.com/", category: "interview" },
  { id: 5, title: "Notion", description: "Flexible note-taking and organization tool.", url: "https://www.notion.so/", category: "notes" },
  { id: 6, title: "Obsidian", description: "Markdown-based notes with powerful linking.", url: "https://obsidian.md/", category: "notes" },
  { id: 7, title: "Duolingo", description: "Bite-sized daily language practice.", url: "https://www.duolingo.com/", category: "language" },
  { id: 8, title: "italki", description: "1-on-1 sessions with native language tutors.", url: "https://www.italki.com/", category: "language" }
];

const filterCategories = [
  { key: "all", label: "All" },
  { key: "dsa", label: "DSA" },
  { key: "interview", label: "Interview Prep" },
  { key: "notes", label: "Notes" },
  { key: "language", label: "Language" }
];

let currentFilter = "all";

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

function renderFilterButtons() {
  const row = document.getElementById("filterRow");
  row.innerHTML = "";

  filterCategories.forEach(function (cat) {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (cat.key === currentFilter ? " active" : "");
    btn.textContent = cat.label;

    btn.addEventListener("click", function () {
      currentFilter = cat.key;
      renderFilterButtons();
      renderResourcesList();
    });

    row.appendChild(btn);
  });
}

function renderResourcesList() {
  const grid = document.getElementById("resourcesGrid");
  grid.innerHTML = "";

  const visibleResources = resourcesData.filter(function (resource) {
    return currentFilter === "all" || resource.category === currentFilter;
  });

  visibleResources.forEach(function (resource) {
    const card = document.createElement("div");
    card.className = "resource-card";

    const tag = document.createElement("span");
    tag.className = "resource-tag";
    tag.textContent = resource.category.toUpperCase();

    const title = document.createElement("p");
    title.className = "resource-title";
    title.textContent = resource.title;

    const desc = document.createElement("p");
    desc.className = "resource-desc";
    desc.textContent = resource.description;

    const link = document.createElement("a");
    link.className = "resource-link";
    link.href = resource.url;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Visit →";

    card.appendChild(tag);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(link);
    grid.appendChild(card);
  });
}

renderSidebar();
renderFilterButtons();
renderResourcesList();