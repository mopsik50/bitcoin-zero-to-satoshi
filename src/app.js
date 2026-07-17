import { lessons, personas } from "./data/course.js";

const STORAGE = {
  completed: "bzts.completed.v1",
  profile: "bzts.profile.v1"
};

const elements = {
  grid: document.querySelector("#lesson-grid"),
  empty: document.querySelector("#empty-state"),
  search: document.querySelector("#search"),
  track: document.querySelector("#track-filter"),
  status: document.querySelector("#status-filter"),
  progress: document.querySelector("#progress"),
  progressLabel: document.querySelector("#progress-label"),
  count: document.querySelector("#lesson-count"),
  dialog: document.querySelector("#profile-dialog"),
  form: document.querySelector("#profile-form"),
  result: document.querySelector("#profile-result")
};

const readJson = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
};

let completed = new Set(readJson(STORAGE.completed, []));
let profile = readJson(STORAGE.profile, null);

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

function lessonMatches(lesson) {
  const query = elements.search.value.trim().toLowerCase();
  const matchesQuery = !query || `${lesson.title} ${lesson.summary} ${lesson.level}`.toLowerCase().includes(query);
  const matchesTrack = elements.track.value === "all" || lesson.track === elements.track.value;
  const matchesStatus = elements.status.value === "all" || lesson.status === elements.status.value;
  return matchesQuery && matchesTrack && matchesStatus;
}

function renderLessons() {
  const filtered = lessons.filter(lessonMatches);
  elements.grid.innerHTML = filtered.map((lesson) => {
    const isDone = completed.has(lesson.id);
    const recommended = profile && personas[profile.persona]?.recommended.includes(lesson.id);
    return `
      <article class="lesson-card" data-id="${escapeHtml(lesson.id)}">
        <div class="lesson-meta">
          <span>${escapeHtml(lesson.level)}${recommended ? " · מומלץ עבורך" : ""}</span>
          <span class="badge ${lesson.status}">${lesson.status === "published" ? "מוכן" : "טיוטה באימות"}</span>
        </div>
        <h3>${escapeHtml(lesson.title)}</h3>
        <p>${escapeHtml(lesson.summary)}</p>
        <div class="lesson-meta">
          <span>${lesson.track === "israel" ? "ביטקוין בישראל" : "יסודות ביטקוין"}</span>
          <span>נבדק: ${escapeHtml(lesson.lastReviewed)}</span>
        </div>
        <div class="lesson-actions">
          <label>
            <input type="checkbox" data-complete="${escapeHtml(lesson.id)}" ${isDone ? "checked" : ""} />
            הושלם
          </label>
          <span>${lesson.sources.length} מקורות</span>
        </div>
      </article>`;
  }).join("");

  elements.empty.hidden = filtered.length > 0;
  document.querySelectorAll("[data-complete]").forEach((checkbox) => {
    checkbox.addEventListener("change", (event) => {
      const id = event.currentTarget.dataset.complete;
      event.currentTarget.checked ? completed.add(id) : completed.delete(id);
      localStorage.setItem(STORAGE.completed, JSON.stringify([...completed]));
      updateProgress();
    });
  });
}

function updateProgress() {
  const done = lessons.filter((lesson) => completed.has(lesson.id)).length;
  const percent = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
  elements.progress.value = percent;
  elements.progressLabel.textContent = `${percent}% הושלמו`;
}

function renderProfile() {
  if (!profile || !personas[profile.persona]) {
    elements.result.hidden = true;
    return;
  }
  const persona = personas[profile.persona];
  elements.result.hidden = false;
  elements.result.innerHTML = `
    <p class="eyebrow">המסלול שלך</p>
    <h2>${escapeHtml(persona.title)}</h2>
    <p>${escapeHtml(persona.description)}${profile.bankReturn ? " מאחר שסימנת מימוש לבנק, שיעורי נתיב הכסף והמימוש קיבלו עדיפות." : ""}</p>`;
}

function saveProfile(event) {
  event.preventDefault();
  const data = new FormData(elements.form);
  const persona = data.get("persona");
  if (!persona) return;
  profile = { persona, bankReturn: data.get("bankReturn") === "on" };
  localStorage.setItem(STORAGE.profile, JSON.stringify(profile));
  elements.dialog.close();
  renderProfile();
  renderLessons();
}

["input", "change"].forEach((eventName) => {
  elements.search.addEventListener(eventName, renderLessons);
  elements.track.addEventListener(eventName, renderLessons);
  elements.status.addEventListener(eventName, renderLessons);
});

document.querySelector("#start-profile").addEventListener("click", () => elements.dialog.showModal());
document.querySelector("#cancel-profile").addEventListener("click", () => elements.dialog.close());
document.querySelector("#close-profile").addEventListener("click", () => elements.dialog.close());
document.querySelector("#reset-profile").addEventListener("click", () => {
  profile = null;
  completed = new Set();
  localStorage.removeItem(STORAGE.profile);
  localStorage.removeItem(STORAGE.completed);
  renderProfile();
  renderLessons();
  updateProgress();
});
elements.form.addEventListener("submit", saveProfile);

elements.count.textContent = `${lessons.length} שיעורים`;
renderProfile();
renderLessons();
updateProgress();
