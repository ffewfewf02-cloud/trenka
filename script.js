let userPlan = JSON.parse(localStorage.getItem("customWorkoutPlan"));
if (!userPlan || !userPlan[1] || !userPlan[1][1] || userPlan[1][1].length === 0) {
  userPlan = JSON.parse(JSON.stringify(defaultPlan));
  localStorage.setItem("customWorkoutPlan", JSON.stringify(userPlan));
}

let currentWeek = Number(localStorage.getItem("activeCustomWeek")) || 1;
let editingDay = 1;
let editingIndex = null;
let timerInterval = null;
let secondsLeft = 0;

const $ = (id) => document.getElementById(id);
const savePlan = () => localStorage.setItem("customWorkoutPlan", JSON.stringify(userPlan));

function updateTimer() {
  const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const s = String(secondsLeft % 60).padStart(2, "0");
  $("timerDisplay").textContent = m + ":" + s;
}

document.querySelectorAll(".t-btn[data-sec]").forEach(btn => {
  btn.onclick = () => {
    clearInterval(timerInterval);
    secondsLeft = Number(btn.dataset.sec);
    $("timerDisplay").style.color = "#00e676";
    updateTimer();
    timerInterval = setInterval(() => {
      secondsLeft--;
      updateTimer();
      if (secondsLeft <= 0) {
        clearInterval(timerInterval);
        $("timerDisplay").style.color = "#ff5252";
        try {
          const ctx = new (window.AudioContext || window.webkitAudioContext)();
          const osc = ctx.createOscillator();
          osc.frequency.value = 880;
          osc.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.3);
        } catch (e) {}
      }
    }, 1000);
  };
});

$("stopTimerBtn").onclick = () => {
  clearInterval(timerInterval);
  secondsLeft = 0;
  $("timerDisplay").style.color = "#00e676";
  updateTimer();
};

function updateStats() {
  let filled = 0, done = 0;
  for (let w = 1; w <= 4; w++) {
    for (let d = 1; d <= 3; d++) {
      const list = userPlan[w][d];
      if (list && list.length > 0) {
        filled++;
        if (list.every(ex => ex.done)) done++;
      }
    }
  }
  $("completedWorkouts").textContent = done;
  $("totalWorkoutsCount").textContent = filled;
  $("overallBar").style.width = filled ? (done / filled) * 100 + "%" : "0%";
}

function openModal(day, idx = null) {
  editingDay = day;
  editingIndex = idx;
  const ex = idx !== null ? userPlan[currentWeek][day][idx] : { name: "", sets: "", weight: "", type: "push" };
  $("modalTitle").textContent = idx !== null ? "Редактировать" : "Добавить в Тренировку " + day;
  $("exNameInput").value = ex.name;
  $("exSetsInput").value = ex.sets;
  $("exWeightInput").value = ex.weight;
  $("exTypeSelect").value = ex.type;
  $("exModal").classList.remove("hidden");
  $("exNameInput").focus();
}

function renderWeek(w) {
  currentWeek = w;
  localStorage.setItem("activeCustomWeek", w);
  document.querySelectorAll(".week-btn").forEach(b => b.classList.toggle("active", Number(b.dataset.week) === w));
  $("copyWeekBar").classList.toggle("hidden", w === 1);
  if (w > 1) $("copyPrevWeekBtn").textContent = "📋 Скопировать из " + (w - 1) + "-й недели";

  const box = $("workoutsContainer");
  box.innerHTML = "";

  for (let d = 1; d <= 3; d++) {
    const list = userPlan[w][d] || [];
    const doneCnt = list.filter(x => x.done).length;
    const isComplete = list.length > 0 && doneCnt === list.length;

    const card = document.createElement("div");
    card.className = "day-card" + (isComplete ? " done-day" : "");

    const header = document.createElement("div");
    header.className = "day-header";
    const badgeText = list.length === 0 ? "Пусто" : (isComplete ? "✅ Выполнена" : doneCnt + " / " + list.length);
    header.innerHTML = '<span class="day-title">Тренировка ' + d + '</span><span class="day-badge">' + badgeText + '</span>';

    const ul = document.createElement("ul");
    ul.className = "exercise-list";

    if (list.length === 0) {
      ul.innerHTML = '<div class="empty-day">Пока нет упражнений</div>';
    } else {
      list.forEach((ex, i) => {
        const li = document.createElement("li");
        li.className = "exercise-item type-" + ex.type + (ex.done ? " checked" : "");
        const sub = [ex.sets, ex.weight].filter(Boolean).join(" — ");
        const subHtml = sub ? '<div class="ex-sub">' + sub + '</div>' : '';
        li.innerHTML = '<div class="ex-left"><input type="checkbox"' + (ex.done ? " checked" : "") + '><div><div class="exercise-text">' + ex.name + '</div>' + subHtml + '</div></div><div class="ex-actions"><button class="small-icon-btn edit">✏️</button><button class="small-icon-btn del">✖</button></div>';

        li.onclick = (e) => {
          if (e.target.closest(".ex-actions")) return;
          userPlan[w][d][i].done = !userPlan[w][d][i].done;
          savePlan();
          renderWeek(w);
        };
        li.querySelector(".edit").onclick = () => openModal(d, i);
        li.querySelector(".del").onclick = () => {
          userPlan[w][d].splice(i, 1);
          savePlan();
          renderWeek(w);
        };
        ul.appendChild(li);
      });
    }

    const addBtn = document.createElement("button");
    addBtn.className = "add-ex-btn";
    addBtn.textContent = "+ Добавить упражнение";
    addBtn.onclick = () => openModal(d);

    const wrap = document.createElement("div");
    wrap.append(header, ul);
    card.append(wrap, addBtn);
    box.appendChild(card);
  }
  updateStats();
}

$("saveExBtn").onclick = () => {
  const name = $("exNameInput").value.trim();
  if (!name) return alert("Введи название!");
  const item = {
    name,
    sets: $("exSetsInput").value.trim(),
    weight: $("exWeightInput").value.trim(),
    type: $("exTypeSelect").value,
    done: editingIndex !== null ? userPlan[currentWeek][editingDay][editingIndex].done : false
  };
  if (editingIndex !== null) userPlan[currentWeek][editingDay][editingIndex] = item;
  else userPlan[currentWeek][editingDay].push(item);
  savePlan();
  $("exModal").classList.add("hidden");
  renderWeek(currentWeek);
};

["exNameInput", "exSetsInput", "exWeightInput"].forEach(id => {
  $(id).onkeydown = (e) => { if (e.key === "Enter") $("saveExBtn").click(); };
});

$("cancelExBtn").onclick = () => $("exModal").classList.add("hidden");
document.onkeydown = (e) => { if (e.key === "Escape") $("exModal").classList.add("hidden"); };

$("copyPrevWeekBtn").onclick = () => {
  if (confirm("Скопировать упражнения из " + (currentWeek - 1) + "-й недели?")) {
    for (let d = 1; d <= 3; d++) {
      userPlan[currentWeek][d] = userPlan[currentWeek - 1][d].map(x => ({ ...x, done: false }));
    }
    savePlan();
    renderWeek(currentWeek);
  }
};

document.querySelectorAll(".week-btn").forEach(b => b.onclick = () => renderWeek(Number(b.dataset.week)));

$("resetChecksBtn").onclick = () => {
  if (confirm("Сбросить все галочки на 4 неделях?")) {
    for (let w = 1; w <= 4; w++) {
      for (let d = 1; d <= 3; d++) userPlan[w][d].forEach(x => x.done = false);
    }
    savePlan();
    renderWeek(1);
  }
};

$("exportPlanBtn").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(userPlan, null, 2)], { type: "application/json" }));
  a.download = "my-workout-plan.json";
  a.click();
};

renderWeek(currentWeek);