function toggleSave(button) {
    button.classList.toggle("saved");
    button.textContent = button.classList.contains("saved") ? "♥ Saved" : "♡ Save";
}
