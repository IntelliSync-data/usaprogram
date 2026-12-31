(function () {
    if (!window.USA_UNIVERSITIES || !window.USA_UNIVERSITIES.length) return;
    const params = new URLSearchParams(window.location.search);
    const uniId = params.get("uni");
    const u = window.USA_UNIVERSITIES.find((x) => x.id === uniId) || window.USA_UNIVERSITIES[0];

    document.title = u.name + " | USA Program";

    const crumb = document.querySelector(".crumb");
    if (crumb)
        crumb.innerHTML =
            '<a href="../../index.html">Home</a>　›　<a href="../../index.html#universities">Universities</a>　›　' +
            u.name;

    const hero = document.querySelector(".hero");
    if (hero) {
        const ey = hero.querySelector(".ey");
        if (ey) ey.textContent = u.tier.toUpperCase() + " · " + u.ranking.toUpperCase();
        const h1 = hero.querySelector("h1");
        if (h1) h1.textContent = u.name;
        const loc = hero.querySelector(".hg > div > div:nth-child(3)");
        if (loc) loc.textContent = "⌖ " + u.city + ", " + u.state + ", United States (" + u.region + ")";
        const tags = hero.querySelector(".tags");
        if (tags)
            tags.innerHTML = `<span>${u.type} University</span><span>${u.levelLabel}</span><span>${u.ranking}</span>`;
        const desc = hero.querySelector(".hg > div > p");
        if (desc)
            desc.textContent = `Explore academic programs (${u.fields}), estimated annual costs (${u.total}), and admission pathways at ${u.name}.`;
        const campus = hero.querySelector(".campus");
        if (campus)
            campus.style.background = `linear-gradient(0deg,#102b5066,#102b5008),url(../../${u.img}) center/cover no-repeat`;
        const cap = hero.querySelector(".cap");
        if (cap) cap.textContent = `CAMPUS · ${u.city.toUpperCase()}, ${u.state.toUpperCase()}`;
    }

    const highlights = document.querySelectorAll(".about-highlight");
    if (highlights.length >= 4) {
        highlights[0].innerHTML = `<b>${u.city}, ${u.state}</b><span>Campus location (${u.region})</span>`;
        highlights[1].innerHTML = `<b>${u.type} University</b><span>Institution type</span>`;
        highlights[2].innerHTML = `<b>${u.ranking}</b><span>Recognition / Pathway</span>`;
        highlights[3].innerHTML = `<b>${u.levelLabel}</b><span>Study levels</span>`;
    }

    const tables = document.querySelectorAll("#costs .table");
    if (tables.length >= 2) {
        tables[0].innerHTML = `<tr><th>Expense</th><th>Estimated Cost</th></tr>
   <tr><td>Tuition (Per academic year)</td><td>${u.tuition}</td></tr>
   <tr><td>Other Required Fees</td><td>${u.other}</td></tr>`;
        tables[1].innerHTML = `<tr><th>Expense</th><th>Estimated Cost</th></tr>
   <tr><td>Housing / Accommodation</td><td>${u.housing}</td></tr>
   <tr><td>Meal Plan</td><td>${u.meal}</td></tr>
   <tr><td>Health Insurance</td><td>${u.insurance}</td></tr>`;
    }
    const totalEl = document.querySelector("#costs .total span:last-child");
    if (totalEl) totalEl.textContent = u.total + " / year";

    const locFact = document.querySelector("#location .fact b");
    if (locFact) locFact.textContent = `${u.city}, ${u.state}, United States`;

    const side = document.querySelector(".side");
    if (side) {
        const glance = side.querySelector(".glance");
        if (glance)
            glance.innerHTML = `<dt>Location</dt><dd>${u.city}, ${u.state}</dd><dt>Study levels</dt><dd>${u.levelLabel}</dd><dt>Tuition</dt><dd>${u.tuition}/yr</dd><dt>Est. Total</dt><dd>${u.total}/yr</dd>`;
    }
})();
