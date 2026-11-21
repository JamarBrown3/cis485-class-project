// Search + filter for the products page.
// Search: from my Dark Souls weapons.js (filterWeapons): hide cards whose name
// doesn't include the typed text, and show "Showing X of Y".
// Filter: from my Xenoblade Events.jsx: build the dropdown from the categories
// the cards actually have, then only show cards in the picked category.
// No React here, so instead of state we just re-check every card on each change.

const grid = document.getElementById("product-grid");
const searchInput = document.getElementById("product-search");
const categorySelect = document.getElementById("category-filter");
const searchStatus = document.getElementById("search-status");
const cards = grid.querySelectorAll(".event-information");

// Build the dropdown options (like Xenoblade's locations list, a Set skips repeats)
const categories = new Set();
cards.forEach((card) => categories.add(card.dataset.category));
[...categories].sort().forEach((category) => {
  const option = document.createElement("option");
  option.value = category;
  option.textContent = category;
  categorySelect.append(option);
});

const filterProducts = () => {
  const searchText = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;
  let visibleCount = 0;

  cards.forEach((card) => {
    const nameMatches = card.dataset.name.includes(searchText);
    const categoryMatches = category === "all" || card.dataset.category === category;
    const matches = nameMatches && categoryMatches;

    card.style.display = matches ? "" : "none";
    if (matches) visibleCount++;
  });

  searchStatus.textContent =
    visibleCount === 0
      ? "No products match your search."
      : `Showing ${visibleCount} of ${cards.length} products.`;
};

searchInput.addEventListener("input", filterProducts);
categorySelect.addEventListener("change", filterProducts);
filterProducts();
