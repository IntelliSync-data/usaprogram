const fmtYr = (v) => (v && v.startsWith("$") ? v + "/yr" : v);
function renderUniversities(items, max = 6) {
    const list = document.getElementById("unilist");
    if (!list) return;
    const slice = (items || []).slice(0, max);
    if (!slice.length) {
        list.innerHTML =
            '<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:24px 0">No matching universities found. <a href="pages/journey/choose.html#university-search" style="color:var(--blue);font-weight:700">Browse all universities →</a></p>';
        return;
    }
    list.innerHTML = slice
        .map(
            (u) => `
  <article class="uni" data-name="${(u.name + " " + u.city + " " + u.state).toLowerCase()}" data-region="${u.region}" data-type="${u.type}" data-level="${u.level}">
   <img src="${u.img}" alt="${u.name}" loading="lazy">
   <div class="uni-body">
    <span class="badge">${u.ranking}</span>
    <h3>${u.name}</h3>
    <p>${u.city}, ${u.state} · ${u.region}</p>
    <small>${u.levelLabel} · ${u.type} · Tuition: ${fmtYr(u.tuition)} (Est. Total: ${u.total})</small>
    <a class="link" href="pages/universities/university-${u.id}.html">Explore profile →</a>
   </div>
  </article>`,
        )
        .join("");
    if (items.length > max && items !== window.USA_UNIVERSITIES) {
        list.insertAdjacentHTML(
            "beforeend",
            `<button type="button" class="btn" style="grid-column:1/-1;justify-self:center">Show all ${items.length} universities</button>`,
        );
        list.lastElementChild.onclick = () => renderUniversities(items, Infinity);
    }
}
function filterUniversities() {
    if (!window.USA_UNIVERSITIES) return;
    const q = document.getElementById("uniSearch").value.toLowerCase().trim();
    const level = document.getElementById("uniLevel").value;
    const region = document.getElementById("uniRegion").value;
    const type = document.getElementById("uniType").value;
    const filtered = window.USA_UNIVERSITIES.filter((u) => {
        const text = (u.name + " " + u.city + " " + u.state).toLowerCase();
        return (
            text.includes(q) &&
            (!level || u.level.includes(level)) &&
            (!region || u.region === region) &&
            (!type || u.type === type)
        );
    });
    renderUniversities(filtered);
}
function send(e) {
    e.preventDefault();
    const t = document.getElementById("toast");
    t.style.display = "block";
    setTimeout(() => (t.style.display = "none"), 4000);
    e.target.reset();
}
if (window.USA_UNIVERSITIES) renderUniversities(window.USA_UNIVERSITIES);
