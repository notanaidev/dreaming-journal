const STORAGE_KEY = "dreamJournal.v1";

const dreamForm = document.getElementById("dreamForm");
const dreamList = document.getElementById("dreamList");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("search");
const clearBtn = document.getElementById("clearBtn");
const exportBtn = document.getElementById("exportBtn");

let dreams = loadDreams();

function loadDreams() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveDreams() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dreams));
}

function escapeHTML(str = "") {
  return str.replace(/[&<>"']/g, (char) => {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return map[char];
  });
}

function formatDate(iso) {
  return new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function parseTags(raw) {
  return raw
    .split(",")
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean)
    .slice(0, 12);
}

function getFilteredDreams() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) return dreams;

  return dreams.filter((dream) => {
    const haystack = [
      dream.title,
      dream.body,
      dream.mood,
      dream.tags.join(" "),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });
}

function renderDreams() {
  const filtered = getFilteredDreams();

  dreamList.innerHTML = "";
  emptyState.hidden = filtered.length > 0;

  filtered
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .forEach((dream) => {
      const item = document.createElement("article");
      item.className = "dream-item";

      const tags = dream.tags
        .map((tag) => `<span class="pill">#${escapeHTML(tag)}</span>`)
        .join("");

      item.innerHTML = `
        <div class="dream-top">
          <div>
            <h3 class="dream-title">${escapeHTML(dream.title || "Untitled dream")}</h3>
            <div class="dream-date">${formatDate(dream.createdAt)}</div>
          </div>
          <button class="delete-btn" data-id="${dream.id}" type="button">Delete</button>
        </div>
        <p class="dream-body">${escapeHTML(dream.body)}</p>
        <div class="pills">
          ${dream.mood ? `<span class="pill">${escapeHTML(dream.mood)}</span>` : ""}
          ${dream.lucid ? `<span class="pill lucid">Lucid</span>` : ""}
          ${tags}
        </div>
      `;

      dreamList.appendChild(item);
    });
}

dreamForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const body = document.getElementById("body").value.trim();
  if (!body) return;

  const dream = {
    id: crypto.randomUUID(),
    title: document.getElementById("title").value.trim(),
    body,
    mood: document.getElementById("mood").value,
    lucid: document.getElementById("lucid").checked,
    tags: parseTags(document.getElementById("tags").value),
    createdAt: new Date().toISOString(),
  };

  dreams.push(dream);
  saveDreams();
  renderDreams();
  dreamForm.reset();
  document.getElementById("body").focus();
});

dreamList.addEventListener("click", (event) => {
  const button = event.target.closest(".delete-btn");
  if (!button) return;

  const id = button.dataset.id;
  const confirmed = confirm("Delete this dream?");
  if (!confirmed) return;

  dreams = dreams.filter((dream) => dream.id !== id);
  saveDreams();
  renderDreams();
});

searchInput.addEventListener("input", renderDreams);

clearBtn.addEventListener("click", () => {
  dreamForm.reset();
  document.getElementById("body").focus();
});

exportBtn.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(dreams, null, 2)], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `dream-journal-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
});

renderDreams();

/*
TODO for Claude:
1. Add voice notes with MediaRecorder + IndexedDB.
2. Add calendar view grouped by date.
3. Add edit mode for existing dreams.
4. Add biometric/app lock.
5. Add recurring symbol/tag insights.
6. Add import JSON + backup/restore.
7. Optional: AI dream summary with clear privacy warning.
*/