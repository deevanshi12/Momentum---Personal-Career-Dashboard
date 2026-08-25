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

let currentGoalKey = localStorage.getItem("momentumGoal") || "dsa";

function getUserName() {
  let name = localStorage.getItem("momentumUserName");
  if (!name) {
    name = window.prompt("What's your name?") || "there";
    localStorage.setItem("momentumUserName", name);
  }
  return name;
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

let completedDates = loadCompletedDates(currentGoalKey);

function loadGoalsList(goalKey) {
  const saved = localStorage.getItem("momentumGoalsList_" + goalKey);
  if (saved) return JSON.parse(saved);

  return [
    { id: 1, name: "Master the basics", progress: 40 },
    { id: 2, name: "Build a project", progress: 20 },
    { id: 3, name: "Go deeper", progress: 10 }
  ];
}

function saveGoalsList() {
  localStorage.setItem("momentumGoalsList_" + currentGoalKey, JSON.stringify(goalsList));
}

let goalsList = loadGoalsList(currentGoalKey);

function loadPlanTasks(goalKey) {
  const saved = localStorage.getItem("momentumPlanTasks_" + goalKey);
  if (saved) return JSON.parse(saved);

  return [
    { id: 1, text: "Review yesterday's progress", done: false },
    { id: 2, text: "Do today's session", done: false }
  ];
}

function savePlanTasks() {
  localStorage.setItem("momentumPlanTasks_" + currentGoalKey, JSON.stringify(planTasks));
}

let planTasks = loadPlanTasks(currentGoalKey);


function renderChart(dates) {
  const chartContainer = document.getElementById("barChart");
  chartContainer.innerHTML = "";

  const weekData = getLast7DaysChartData(dates);

  weekData.forEach(function (day) {
    const column = document.createElement("div");
    column.className = "bar-column";

    const bar = document.createElement("div");
    bar.className = day.done ? "bar active" : "bar";
    bar.style.height = day.done ? "100%" : "30%";

    const label = document.createElement("span");
    label.className = "bar-label";
    label.textContent = day.label;

    column.appendChild(bar);
    column.appendChild(label);
    chartContainer.appendChild(column);
  });
}

function renderGoalsList() {
  const container = document.getElementById("goalsList");
  container.innerHTML = "";

  goalsList.forEach(function (goal) {
    const row = document.createElement("div");
    row.className = "goal-row";

    const top = document.createElement("div");
    top.className = "goal-row-top";

    const name = document.createElement("span");
    name.className = "goal-name";
    name.textContent = goal.name;

    const percent = document.createElement("span");
    percent.className = "goal-percent";
    percent.textContent = goal.progress + "%";

    top.appendChild(name);
    top.appendChild(percent);

    const track = document.createElement("div");
    track.className = "goal-progress-track";

    const fill = document.createElement("div");
    fill.className = "goal-progress-fill";
    fill.style.width = goal.progress + "%";
    track.appendChild(fill);

    const bumpBtn = document.createElement("button");
    bumpBtn.className = "goal-bump-btn";
    bumpBtn.textContent = "+10%";
    bumpBtn.addEventListener("click", function () {
      goal.progress = Math.min(100, goal.progress + 10);
      saveGoalsList();
      renderGoalsList();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "✕";
    deleteBtn.title = "Delete goal";
    deleteBtn.addEventListener("click", function () {
      goalsList = goalsList.filter(function (g) {
        return g.id !== goal.id;
      });
      saveGoalsList();
      renderGoalsList();
    });

    const actionsRow = document.createElement("div");
    actionsRow.className = "goal-actions";
    actionsRow.appendChild(bumpBtn);
    actionsRow.appendChild(deleteBtn);

    row.appendChild(top);
    row.appendChild(track);
    row.appendChild(actionsRow);
    container.appendChild(row);
  });
}

function renderPlanList() {
  const container = document.getElementById("planList");
  container.innerHTML = "";

  planTasks.forEach(function (task) {
    const item = document.createElement("div");
    item.className = "plan-item";

    const checkbox = document.createElement("div");
    checkbox.className = "plan-checkbox" + (task.done ? " checked" : "");
    checkbox.textContent = task.done ? "✓" : "";

    const text = document.createElement("span");
    text.className = "plan-text" + (task.done ? " done" : "");
    text.textContent = task.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn plan-delete-btn";
    deleteBtn.textContent = "✕";
    deleteBtn.title = "Delete task";
    deleteBtn.addEventListener("click", function (event) {
      event.stopPropagation();

      planTasks = planTasks.filter(function (t) {
        return t.id !== task.id;
      });
      savePlanTasks();
      renderPlanList();
    });

    item.appendChild(checkbox);
    item.appendChild(text);
    item.appendChild(deleteBtn);

    item.addEventListener("click", function () {
      task.done = !task.done;
      savePlanTasks();
      renderPlanList();
    });

    container.appendChild(item);
  });
}
function renderSidebar() {
  const nav = document.getElementById("sidebarNav");
  nav.innerHTML = "";

  sidebarItems.forEach(function (item) {
    const isActive = item.type === "goal" && item.goalKey === currentGoalKey;

    const link = document.createElement("button");
    link.className = "sidebar-link" + (isActive ? " active" : "");
    link.innerHTML = item.icon + "<span>" + item.label + "</span>";

    link.addEventListener("click", function () {
      if (item.type === "goal") {
        switchGoal(item.goalKey, item.label);
      } else if (item.type === "page") {
        window.location.href = item.href;
      } else if (item.type === "placeholder") {
        alert(item.label + " — coming soon!");
      }
    });

    nav.appendChild(link);
  });
}

function switchGoal(goalKey, goalName) {
  localStorage.setItem("momentumGoal", goalKey);
  localStorage.setItem("momentumGoalName", goalName);

  currentGoalKey = goalKey;
  completedDates = loadCompletedDates(currentGoalKey);
  goalsList = loadGoalsList(currentGoalKey);
  planTasks = loadPlanTasks(currentGoalKey);

  updateDashboard();
}

function updateDashboard() {
  const goalName = localStorage.getItem("momentumGoalName") || "Your Goal";

  document.getElementById("goalHeading").textContent = goalName;
  document.getElementById("streakValue").textContent = getCurrentStreak(completedDates);
  document.getElementById("bestValue").textContent = getBestStreak(completedDates);
  document.getElementById("totalValue").textContent = getTotalDaysThisWeek(completedDates);

  renderChart(completedDates);
  renderGoalsList();
  renderPlanList();
  renderSidebar();

  const doneToday = completedDates.includes(getTodayString());
  markDoneBtn.textContent = doneToday ? "✓ Done for today" : "Mark today done";
  markDoneBtn.disabled = doneToday;
}

const newGoalInput = document.getElementById("newGoalInput");
const addGoalBtn = document.getElementById("addGoalBtn");

function handleAddGoal() {
  const value = newGoalInput.value.trim();

  if (value === "") return;

  goalsList.push({
    id: Date.now(),
    name: value,
    progress: 0
  });

  saveGoalsList();
  renderGoalsList();
  newGoalInput.value = "";
}

addGoalBtn.addEventListener("click", handleAddGoal);

newGoalInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    handleAddGoal();
  }
});

const newTaskInput = document.getElementById("newTaskInput");
const addTaskBtn = document.getElementById("addTaskBtn");

function handleAddTask() {
  const value = newTaskInput.value.trim();

  if (value === "") return;

  planTasks.push({
    id: Date.now(),
    text: value,
    done: false
  });

  savePlanTasks();
  renderPlanList();
  newTaskInput.value = "";
}

addTaskBtn.addEventListener("click", handleAddTask);

newTaskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    handleAddTask();
  }
});

const markDoneBtn = document.getElementById("markDoneBtn");

function handleMarkDone() {
  const today = getTodayString();

  if (!completedDates.includes(today)) {
    completedDates.push(today);
    saveCompletedDates(currentGoalKey, completedDates);
  }

  updateDashboard();
}

markDoneBtn.addEventListener("click", handleMarkDone);

const userName = getUserName();
document.getElementById("greetingText").textContent = getGreeting() + ", " + userName;

updateDashboard();