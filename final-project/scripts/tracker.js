const STORAGE_KEY = "ht_entries_v1";

function loadEntries(){
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch { return []; }
}
function saveEntries(entries){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

let entries = loadEntries(); // array of {date, water, steps, sleep}

// Render entries
const entriesEl = document.getElementById("entries");
function renderEntries(list){
  if (!entriesEl) return;
  if (!list.length){
    entriesEl.innerHTML = `<p class="card">No entries yet. Add your first above!</p>`;
    return;
  }
  entriesEl.innerHTML = list.map(e => `
    <article class="card entry">
      <h3>${e.date}</h3>
      <p>💧 Water: <strong>${e.water}</strong> cups</p>
      <p>👣 Steps: <strong>${e.steps}</strong></p>
      <p>🛌 Sleep: <strong>${e.sleep}</strong> hrs</p>
    </article>
  `).join("");
}

// Stats helpers
function average(arr){ return arr.length ? (arr.reduce((a,b)=>a+b,0)/arr.length) : 0; }
function lastNDays(list, n){
  const now = new Date();
  const from = new Date(now); from.setDate(now.getDate()-n+1);
  return list.filter(e => {
    const d = new Date(e.date + "T00:00:00");
    return d >= from && d <= now;
  });
}
function renderStats(list){
  const statsEl = document.getElementById("stats");
  if (!statsEl) return;
  const avgWater = average(list.map(e => Number(e.water)));
  const avgSteps = average(list.map(e => Number(e.steps)));
  const avgSleep = average(list.map(e => Number(e.sleep)));
  statsEl.innerHTML = `
    <div class="stat"><div>Avg Water</div><div class="num">${avgWater.toFixed(1)}</div></div>
    <div class="stat"><div>Avg Steps</div><div class="num">${Math.round(avgSteps)}</div></div>
    <div class="stat"><div>Avg Sleep</div><div class="num">${avgSleep.toFixed(1)}h</div></div>
  `;
}

// Initial render
renderEntries(entries);
renderStats(entries);

// Add entry (DOM interaction, conditional branching)
const form = document.getElementById("entryForm");
if (form){
  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const date = form.date.value;
    const water = Number(form.water.value);
    const steps = Number(form.steps.value);
    const sleep = Number(form.sleep.value);

    if (!date || water<0 || steps<0 || sleep<0){
      alert("Please enter valid values.");
      return;
    }

    // Ensure unique date (replace if exists)
    const existingIdx = entries.findIndex(en => en.date === date);
    const newEntry = {date, water, steps, sleep};
    if (existingIdx >= 0) entries[existingIdx] = newEntry;
    else entries.push(newEntry);

    saveEntries(entries);
    renderEntries(entries);
    renderStats(entries);
    form.reset();
  });
}

// Filters (array methods)
const filters = document.querySelectorAll(".chip");
filters.forEach(btn=>{
  btn.addEventListener("click", ()=>{
    filters.forEach(b=>b.setAttribute("aria-pressed","false"));
    btn.setAttribute("aria-pressed","true");

    const f = btn.dataset.filter;
    let subset = entries;
    if (f === "last7") subset = lastNDays(entries, 7);
    else if (f === "greatSleep") subset = entries.filter(e=>Number(e.sleep) >= 7);
    else if (f === "waterGoal") subset = entries.filter(e=>Number(e.water) >= 8);

    renderEntries(subset);
    renderStats(subset);
  });
});

// Export / Clear (events + conditional logic)
const exportBtn = document.getElementById("exportBtn");
if (exportBtn){
  exportBtn.addEventListener("click", ()=>{
    const data = JSON.stringify(entries, null, 2);
    const blob = new Blob([data], {type:"application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "health-entries.json"; a.click();
    URL.revokeObjectURL(url);
  });
}

const clearBtn = document.getElementById("clearBtn");
if (clearBtn){
  clearBtn.addEventListener("click", ()=>{
    if (confirm("Clear ALL entries? This cannot be undone.")){
      entries = [];
      saveEntries(entries);
      renderEntries(entries);
      renderStats(entries);
    }
  });
}
