document.addEventListener("DOMContentLoaded", function () {
    const toggleButtons = document.querySelectorAll(".toggle-details-btn");

    for (let i = 0; i < toggleButtons.length; i++) {
        toggleButtons[i].addEventListener("click", function () {
            const extraInfo = this.nextElementSibling;
            const isHidden = extraInfo.style.display === "none" || extraInfo.style.display === "";

            extraInfo.style.display = isHidden ? "block" : "none";
            this.textContent = isHidden ? "Hide Visitor Info" : "Show Visitor Info";
            this.setAttribute("aria-expanded", isHidden);
        });
    }
});