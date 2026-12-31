const KEY = "usaProgramScholarshipPlan";
const el = (id) => document.getElementById(id);
const fields = { scholarship: "scholarshipName", university: "universityName", deadline: "deadline", intake: "intake" };
const checks = [...document.querySelectorAll(".taskcheck")];
let tasks = [];
let nextId = 1;
function save() {
    const data = { checks: checks.map((c) => c.checked), tasks };
    for (const k in fields) data[k] = el(fields[k]).value;
    try {
        localStorage.setItem(KEY, JSON.stringify(data));
        return true;
    } catch (e) {
        return false;
    }
}
function showProgress(done, total, noun, text, percent, fill) {
    const pct = total ? Math.round((done / total) * 100) : 0;
    el(text).textContent = `${done} of ${total} ${noun} completed`;
    el(percent).textContent = pct + "%";
    el(fill).style.width = pct + "%";
}
function updateChecklist() {
    showProgress(
        checks.filter((c) => c.checked).length,
        checks.length,
        "items",
        "progressText",
        "progressPercent",
        "progressFill",
    );
}
function updateTaskProgress() {
    el("emptyNote").style.display = tasks.length ? "none" : "block";
    showProgress(
        tasks.filter((t) => t.done || t.status === "Completed").length,
        tasks.length,
        "tasks",
        "taskProgress",
        "taskPercent",
        "taskFill",
    );
}
function renderTasks() {
    el("taskRows").innerHTML = tasks
        .map(
            (t) =>
                `<tr data-id="${t.id}" class="${t.done ? "done" : ""}"><td><input type="checkbox" ${t.done ? "checked" : ""} onchange="toggleTask(${t.id},this.checked)" aria-label="Mark task complete"></td><td><input type="text" value="${escapeHtml(t.name)}" oninput="editTask(${t.id},'name',this.value)" aria-label="Task name"></td><td><input type="date" value="${t.date}" onchange="editTask(${t.id},'date',this.value)" aria-label="Due date"></td><td><select onchange="editTask(${t.id},'status',this.value)"><option ${t.status === "Not Started" ? "selected" : ""}>Not Started</option><option ${t.status === "In Progress" ? "selected" : ""}>In Progress</option><option ${t.status === "Completed" ? "selected" : ""}>Completed</option></select></td><td><button class="secondary" style="padding:6px 9px" onclick="removeTask(${t.id})">Remove</button></td></tr>`,
        )
        .join("");
    updateTaskProgress();
}
function escapeHtml(s) {
    return String(s).replace(
        /[&<>"']/g,
        (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
}
// Updates the row in place: re-rendering the table here drops focus and swallows the user's next click.
function syncRow(t) {
    const row = document.querySelector(`#taskRows tr[data-id="${t.id}"]`);
    row.classList.toggle("done", t.done);
    row.querySelector('input[type="checkbox"]').checked = t.done;
    row.querySelector("select").value = t.status;
    updateTaskProgress();
    save();
}
function toggleTask(id, v) {
    const t = tasks.find((x) => x.id === id);
    if (t) {
        t.done = v;
        t.status = v ? "Completed" : t.status === "Completed" ? "In Progress" : t.status;
        syncRow(t);
    }
}
function editTask(id, key, value) {
    const t = tasks.find((x) => x.id === id);
    if (!t) return;
    t[key] = value;
    if (key === "status") t.done = value === "Completed";
    syncRow(t);
}
function removeTask(id) {
    tasks = tasks.filter((t) => t.id !== id);
    renderTasks();
    save();
}
el("addTask").addEventListener("click", () => {
    tasks.push({ id: nextId++, name: "New application task", date: "", status: "Not Started", done: false });
    renderTasks();
    save();
});
el("savePlan").addEventListener("click", () => {
    alert(
        save()
            ? "Your plan has been saved in this browser."
            : "Your browser is blocking saving, so the plan could not be saved.",
    );
});
el("clearPlan").addEventListener("click", () => {
    if (confirm("Clear all tasks from this planner?")) {
        tasks = [];
        renderTasks();
        save();
    }
});
try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved) {
        for (const k in fields) el(fields[k]).value = saved[k] || "";
        checks.forEach((c, i) => (c.checked = !!(saved.checks || [])[i]));
        tasks = saved.tasks || [];
        nextId = Math.max(0, ...tasks.map((t) => t.id)) + 1;
    }
} catch (e) {}
checks.forEach((c) =>
    c.addEventListener("change", () => {
        updateChecklist();
        save();
    }),
);
Object.values(fields).forEach((id) => {
    el(id).addEventListener("input", save);
    el(id).addEventListener("change", save);
});
addEventListener("storage", (e) => {
    if (e.key === KEY) location.reload();
});
updateChecklist();
renderTasks();
