document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.getElementById("menuToggle");
    const topBar = document.getElementById("topBar");

    if (menuToggle && topBar) {
        menuToggle.addEventListener("click", function () {
            const isOpen = topBar.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", isOpen);
        });
    }
});