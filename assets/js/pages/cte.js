const filters = [...document.querySelectorAll(".filter")],
    courses = [...document.querySelectorAll(".course")],
    search = document.getElementById("courseSearch"),
    empty = document.getElementById("emptyState");
let active = "all";
function update() {
    const q = search.value.trim().toLowerCase();
    let shown = 0;
    courses.forEach((c) => {
        const okCat = active === "all" || c.dataset.cat === active;
        const okText = c.innerText.toLowerCase().includes(q);
        c.style.display = okCat && okText ? "" : "none";
        if (okCat && okText) shown++;
    });
    empty.style.display = shown ? "none" : "block";
}
filters.forEach((b) =>
    b.addEventListener("click", () => {
        filters.forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        active = b.dataset.filter;
        update();
    }),
);
search.addEventListener("input", update);
