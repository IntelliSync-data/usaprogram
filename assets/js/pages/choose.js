const fmtYr = (v) => (v && v.startsWith("$") ? v + "/yr" : v);
const priceYr = (v) => (v.startsWith("$") ? v + "<small> /yr</small>" : `<span>${v}</span>`);
const keyFields = (s) => {
    const f = s.split(" · "),
        rest = f.slice(2);
    return (
        f
            .slice(0, 2)
            .map((x) => `<span>${x}</span>`)
            .join("") + (rest.length ? `<span class="more" title="${rest.join(", ")}">+${rest.length} more</span>` : "")
    );
};
// DePaul has no logo in the source PDF, so it gets a text tile.
const schoolLogo = (u) =>
    u.id === "depaul"
        ? '<div class="uni-logo text">DEPAUL</div>'
        : `<div class="uni-logo"><img src="../../assets/img/universities/logos/${u.id}.png" alt="${u.name} logo"></div>`;
let compareIds = [];
function renderChooseUniversities() {
    const cards = document.getElementById("cards");
    if (!cards || !window.USA_UNIVERSITIES) return;
    cards.innerHTML = window.USA_UNIVERSITIES.map(
        (u) => `
  <article class="uni" data-id="${u.id}" data-name="${u.name}" data-state="${u.state} ${u.city}" data-region="${u.region}" data-level="${u.level}" data-type="${u.type}">
   <div class="photo"><img src="../../${u.img}" alt="${u.name}" loading="lazy"><span class="label">${u.ranking}</span></div>
   ${schoolLogo(u)}
   <div class="uni-body">
    <h3>${u.name}</h3>
    <p class="location">${u.city}, ${u.state} · ${u.region}</p>
    <div class="meta"><span class="pill">${u.type}</span><span class="pill">${u.levelLabel}</span></div>
    <div class="price"><div>Tuition<b>${priceYr(u.tuition)}</b></div><div>Est. total<b>${priceYr(u.total)}</b></div></div>
    <div class="kf-label">Key fields</div><div class="kf">${keyFields(u.fields)}</div>
    <div class="card-actions"><a class="textlink" href="../universities/university-${u.id}.html">View University Profile →</a><label class="compare"><input type="checkbox" value="${u.id}" ${compareIds.includes(u.id) ? "checked" : ""} onchange="toggleCompare('${u.id}',this)"> Compare</label></div>
   </div>
  </article>`,
    ).join("");
}
function toggleCompare(id, cb) {
    if (cb.checked) {
        if (compareIds.length >= 3) {
            cb.checked = false;
            alert("You can compare up to 3 universities at a time.");
            return;
        }
        if (!compareIds.includes(id)) compareIds.push(id);
    } else {
        compareIds = compareIds.filter((x) => x !== id);
    }
    renderCompareTable();
}
function renderCompareTable() {
    const table = document.querySelector(".comparebox table");
    if (!table || !window.USA_UNIVERSITIES) return;
    const picked = compareIds.map((id) => window.USA_UNIVERSITIES.find((u) => u.id === id)).filter(Boolean);
    const cols = [picked[0] || null, picked[1] || null, picked[2] || null];
    const cell = (u, fn, placeholder) => (u ? fn(u) : `<span style="color:#8a99ad">${placeholder}</span>`);
    table.innerHTML = `
  <thead><tr>
   <th>What to compare</th>
   <th>${cols[0] ? cols[0].name : "University A"}</th>
   <th>${cols[1] ? cols[1].name : "University B"}</th>
   <th>${cols[2] ? cols[2].name : "University C"}</th>
  </tr></thead>
  <tbody>
   <tr><td>Location</td>${cols.map((u) => `<td>${cell(u, (x) => `${x.city}, ${x.state} · ${x.region}`, "City & State")}</td>`).join("")}</tr>
   <tr><td>Institution type</td>${cols.map((u) => `<td>${cell(u, (x) => x.type, "Public / Private")}</td>`).join("")}</tr>
   <tr><td>Study level</td>${cols.map((u) => `<td>${cell(u, (x) => x.levelLabel, "Undergraduate / Graduate")}</td>`).join("")}</tr>
   <tr><td>Key fields</td>${cols.map((u) => `<td>${cell(u, (x) => x.fields, "Program availability")}</td>`).join("")}</tr>
   <tr><td>Tuition</td>${cols.map((u) => `<td>${cell(u, (x) => fmtYr(x.tuition), "Verify with university")}</td>`).join("")}</tr>
   <tr><td>Estimated annual cost</td>${cols.map((u) => `<td>${cell(u, (x) => fmtYr(x.total), "Verify with university")}</td>`).join("")}</tr>
   <tr><td>Recognition / Pathway</td>${cols.map((u) => `<td>${cell(u, (x) => x.ranking, "Ranking / Pathway")}</td>`).join("")}</tr>
   <tr><td>University profile</td>${cols.map((u) => `<td>${cell(u, (x) => `<a class="textlink" href="../universities/university-${x.id}.html">View profile →</a>`, "Select above")}</td>`).join("")}</tr>
  </tbody>`;
}
function filterUniversities() {
    const q = document.getElementById("search").value.toLowerCase().trim();
    const level = document.getElementById("level").value;
    const region = document.getElementById("region").value;
    const type = document.getElementById("type").value;
    let visible = 0;
    document.querySelectorAll(".uni").forEach((card) => {
        const matchText = (card.dataset.name + " " + card.dataset.state).toLowerCase().includes(q);
        const matchLevel = !level || card.dataset.level.includes(level);
        const matchRegion = !region || card.dataset.region === region;
        const matchType = !type || card.dataset.type === type;
        const show = matchText && matchLevel && matchRegion && matchType;
        card.style.display = show ? "" : "none";
        if (show) visible++;
    });
    document.getElementById("count").textContent =
        "Showing " + visible + " partner universit" + (visible === 1 ? "y" : "ies");
}
document.getElementById("sort").addEventListener("change", (e) => {
    const order = window.USA_UNIVERSITIES.map((u) => u.id);
    const by =
        {
            "Name: A–Z": (a, b) => a.dataset.name.localeCompare(b.dataset.name),
            Location: (a, b) => a.dataset.state.localeCompare(b.dataset.state),
        }[e.target.value] || ((a, b) => order.indexOf(a.dataset.id) - order.indexOf(b.dataset.id));
    const cards = document.getElementById("cards");
    cards.append(...[...cards.children].sort(by));
});
renderChooseUniversities();
renderCompareTable();
filterUniversities();
document
    .querySelectorAll("#search,#level,#region,#type")
    .forEach((el) => el.addEventListener("change", filterUniversities));
document.getElementById("search").addEventListener("input", filterUniversities);
