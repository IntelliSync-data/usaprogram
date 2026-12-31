function filterCountries() {
    const q = document
        .getElementById("search")
        .value.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .trim();
    const t = document.getElementById("type").value;
    let count = 0;
    document.querySelectorAll(".country").forEach((c) => {
        const ok = c.dataset.name.includes(q) && (!t || c.dataset.type === t);
        c.style.display = ok ? "flex" : "none";
        if (ok) count++;
    });
    document.getElementById("empty").style.display = count ? "none" : "block";
}
function sendForm(e) {
    e.preventDefault();
    const toast = document.getElementById("toast");
    toast.style.display = "block";
    setTimeout(() => (toast.style.display = "none"), 4200);
    e.target.reset();
}
