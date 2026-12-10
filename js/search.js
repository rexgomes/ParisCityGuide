document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("searchInput");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const tiles = document.querySelectorAll("#attractionsPanel .tile");
    const resultsCount = document.getElementById("resultsCount");

    let selectedCategory = "All";

    function filterAttractions() {
        const searchText = searchInput ? searchInput.value.toLowerCase().trim() : "";
        let visibleCount = 0;

        for (let i = 0; i < tiles.length; i++) {
            const tile = tiles[i];
            const cardText = tile.textContent.toLowerCase();
            const categoryText = tile.querySelector(".category").textContent.toLowerCase();

            const matchesCategory =
                selectedCategory === "All" ||
                categoryText.includes(selectedCategory.toLowerCase());

            const matchesSearch = cardText.includes(searchText);

            if (matchesCategory && matchesSearch) {
                tile.style.display = "";
                visibleCount++;
            } else {
                tile.style.display = "none";
            }
        }

        if (resultsCount) {
            resultsCount.textContent = "Showing " + visibleCount + " of " + tiles.length + " attractions";
        }
    }

    // Search input listener
    if (searchInput) {
        searchInput.addEventListener("input", filterAttractions);
    }

    // Category button listeners
    for (let i = 0; i < filterButtons.length; i++) {
        filterButtons[i].addEventListener("click", function () {
            for (let j = 0; j < filterButtons.length; j++) {
                filterButtons[j].classList.remove("active");
            }
            this.classList.add("active");
            selectedCategory = this.textContent.trim();
            filterAttractions();
        });
    }
});