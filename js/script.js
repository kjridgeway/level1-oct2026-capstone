
/*
 * PIXELMON CHARACTER SEARCH
 * Shared character-site browser script
 */

// Pixelmon records.
const pixelmonRecords = [
  {
    title: "Charmander",
    type: "Fire",
    spawnTime: "20 minutes",
    pokedexNumber: 4,
    biome: "Mountain",
    description: "A Fire-type Pixelmon that has a flame burning at the end of its tail.",
    image: "./images/charmander.avif"
  },
  {
    title: "Charmeleon",
    type: "Fire",
    spawnTime: "25 minutes",
    pokedexNumber: 5,
    biome: "Mountain",
    description: "A Fire-type Pixelmon that becomes stronger as it evolves.",
    image: "./images/charmeleon.avif"
  },
  {
    title: "Charizard",
    type: "Fire / Flying",
    spawnTime: "35 minutes",
    pokedexNumber: 6,
    biome: "Mountain",
    description: "A powerful Fire and Flying-type Pixelmon that can fly.",
    image: "./images/charizard.avif"
  }
];

// HTML element references.
let searchForm;
let searchQuery;
let resultsContainer;
let resultCount;
let feedbackMessage;

// Initialize PixelDex after the document loads.
document.addEventListener("DOMContentLoaded", () => {
  searchForm = document.getElementById("searchForm");
  searchQuery = document.getElementById("searchQuery");
  resultsContainer = document.getElementById("resultsContainer");
  resultCount = document.getElementById("resultCount");
  feedbackMessage = document.getElementById("feedbackMessage");

  // Exit if the required PixelDex elements are missing.
  if (!searchForm || !searchQuery || !resultsContainer) {
    return;
  }

  console.log("PixelDex initialized successfully.");

  renderPixelmon(pixelmonRecords);
  searchForm.addEventListener("submit", handleSearchSubmit);
});

// Search Pixelmon records by name.
function searchPixelmon(records, query) {
  const cleanedQuery = query.trim().toLowerCase();

  if (!cleanedQuery) {
    return records;
  }

  return records.filter((pixelmon) =>
    pixelmon.title.toLowerCase().includes(cleanedQuery)
  );
}

// Create and display Pixelmon cards.
function renderPixelmon(results) {
  if (!resultsContainer) return;

  resultsContainer.replaceChildren();

  for (const pixelmon of results) {
    const card = document.createElement("article");
    card.className = "pixelmon-card";

    const image = document.createElement("img");
    image.src = pixelmon.image;
    image.alt = `Image of ${pixelmon.title}, a ${pixelmon.type} Pixelmon`;

    image.onerror = function () {
      this.style.display = "none";
    };

    const title = document.createElement("h3");
    title.textContent = pixelmon.title;

    const number = document.createElement("p");
    number.textContent = `Pokédex #: ${pixelmon.pokedexNumber}`;

    const type = document.createElement("p");
    type.textContent = `Type: ${pixelmon.type}`;

    const biome = document.createElement("p");
    biome.textContent = `Biome: ${pixelmon.biome}`;

    const description = document.createElement("p");
    description.textContent = pixelmon.description;

    card.append(
      image,
      title,
      number,
      type,
      biome,
      description
    );

    resultsContainer.appendChild(card);
  }

  if (resultCount) {
    resultCount.textContent = `Results Found: ${results.length}`;
  }

  if (feedbackMessage) {
    feedbackMessage.textContent = results.length === 0
      ? "No Pixelmon records found. Try another search."
      : "";
  }

  console.log("Pixelmon cards rendered:", results.length);
}

// Handle PixelDex search submissions.
function handleSearchSubmit(event) {
  event.preventDefault();

  const filteredResults = searchPixelmon(
    pixelmonRecords,
    searchQuery.value
  );

  renderPixelmon(filteredResults);
}
