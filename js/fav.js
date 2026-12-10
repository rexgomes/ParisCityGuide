document.addEventListener("DOMContentLoaded", function () {
    let savedCards = JSON.parse(localStorage.getItem("parisSavedTiles")) || [];

    function saveToStorage() {
        localStorage.setItem("parisSavedTiles", JSON.stringify(savedCards));
        updateCounters();
    }

    function updateCounters() {
        const navCount = document.getElementById("navFavCount");
        const totalSaved = document.getElementById("totalSaved");

        if (navCount) navCount.textContent = savedCards.length;
        if (totalSaved) totalSaved.textContent = savedCards.length;
    }

    function isSaved(title) {
        for (let i = 0; i < savedCards.length; i++) {
            if (savedCards[i].title === title) {
                return true;
            }
        }
        return false;
    }

    function removeCardByTitle(title) {
        const updated = [];
        for (let i = 0; i < savedCards.length; i++) {
            if (savedCards[i].title !== title) {
                updated.push(savedCards[i]);
            }
        }
        savedCards = updated;
        saveToStorage();
    }

    updateCounters();

    // Attractions Page: Add / Remove Favourites
    const attractionsPanel = document.getElementById("attractionsPanel");
    if (attractionsPanel) {
        const tiles = attractionsPanel.querySelectorAll(".tile");

        for (let i = 0; i < tiles.length; i++) {
            const tile = tiles[i];
            const title = tile.querySelector("h2").textContent.trim();
            const favBtn = tile.querySelector(".fav");

            if (isSaved(title)) {
                favBtn.textContent = "Remove from favourites";
                favBtn.classList.add("saved");
            }

            favBtn.addEventListener("click", function () {
                if (isSaved(title)) {
                    removeCardByTitle(title);
                    favBtn.textContent = "Add to favourites";
                    favBtn.classList.remove("saved");
                } else {
                    savedCards.push({
                        title: title,
                        html: tile.innerHTML
                    });
                    saveToStorage();
                    favBtn.textContent = "Remove from favourites";
                    favBtn.classList.add("saved");
                }
            });
        }
    }

    // 2. Favourites Page: Display Saved Cards & Remove
    const favouritesPanel = document.getElementById("favouritesPanel");
    const emptyMessage = document.getElementById("emptyMessage");

    function renderFavourites() {
        if (!favouritesPanel) return;

        favouritesPanel.innerHTML = "";

        if (savedCards.length === 0) {
            if (emptyMessage) emptyMessage.style.display = "block";
            return;
        }

        if (emptyMessage) emptyMessage.style.display = "none";

        for (let i = 0; i < savedCards.length; i++) {
            const item = savedCards[i];
            const tile = document.createElement("div");
            tile.className = "tile";
            tile.innerHTML = item.html;

            const favBtn = tile.querySelector(".fav");
            if (favBtn) {
                favBtn.textContent = "Remove from favourites";
                favBtn.classList.add("saved");

                favBtn.addEventListener("click", function () {
                    removeCardByTitle(item.title);
                    renderFavourites();
                });
            }

            favouritesPanel.appendChild(tile);
        }
    }

    renderFavourites();
});