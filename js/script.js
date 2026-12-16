
// ==================================================
// PIXELMON CHARACTER SEARCH
// Shared character-site browser script
// ==================================================

// Wait until the HTML document has finished loading.
document.addEventListener("DOMContentLoaded", function () {
  console.log("DOM fully loaded and Pixelmon script running");

  // Display all Pixelmon records when the page first opens.
  renderPixelmon(pixelmonRecords);

  // Event listener to the form.
  if (searchForm) {
    searchForm.addEventListener("submit", handleSearchSubmit);
  } else {
    console.error("Search form was not found.");
  }
});

// ==================================================
// PIXELMON RECORDS
// ==================================================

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

// ==================================================
// HTML ELEMENT REFERENCES
// ==================================================

// These IDs must match the IDs in interactive.html.
const searchForm = document.getElementById("searchForm");
const searchQuery = document.getElementById("searchQuery");
const resultsContainer = document.getElementById("resultsContainer");
const resultCount = document.getElementById("resultCount");
const feedbackMessage = document.getElementById("feedbackMessage");

// ==================================================
// SEARCH FUNCTION
// ==================================================

// Search the records using the Pixelmon's name.
function searchPixelmon(records, query) {

  // Remove unnecessary spaces and make the search case-insensitive.
  const cleanedQuery = query.trim().toLowerCase();

  // Return every record if the search field is empty.
  if (cleanedQuery === "") {
    return records;
  }

  // Return only records whose names contain the search text.
  return records.filter(function (pixelmon) {
    return pixelmon.title.toLowerCase().includes(cleanedQuery);
  });
}

// ==================================================
// RENDER FUNCTION
// ==================================================

// Create and display the Pixelmon cards.
function renderPixelmon(results) {

  // Check that the results container exists before adding cards.
  if (!resultsContainer) {
    console.error("Results container was not found.");
    return;
  }

  // Clear previous cards before displaying new results.
  resultsContainer.replaceChildren();

  // Create one card for every Pixelmon record.
  for (const pixelmon of results) {

    // Create an article to hold the Pixelmon information.
    const card = document.createElement("article");
    card.className = "pixelmon-card";

    // Create the Pixelmon image.
    const image = document.createElement("img");
    image.src = pixelmon.image;
    image.alt = `Image of ${pixelmon.title}, a ${pixelmon.type} Pixelmon`;

    // Hide the image if its file cannot be loaded.
    image.onerror = function () {
      this.style.display = "none";
    };

    // Create the Pixelmon name.
    const title = document.createElement("h3");
    title.textContent = pixelmon.title;

    // Create the Pokédex number.
    const number = document.createElement("p");
    number.textContent = `Pokédex #: ${pixelmon.pokedexNumber}`;

    // Create the Pixelmon type.
    const type = document.createElement("p");
    type.textContent = `Type: ${pixelmon.type}`;

    // Create the Pixelmon biome.
    const biome = document.createElement("p");
    biome.textContent = `Biome: ${pixelmon.biome}`;

    // Create the Pixelmon description.
    const description = document.createElement("p");
    description.textContent = pixelmon.description;

    // Add all elements to the card.
    card.append(
      image,
      title,
      number,
      type,
      biome,
      description
    );

    // Add the completed card to the results container.
    resultsContainer.appendChild(card);
  }

  // Update the number of records displayed.
  if (resultCount) {
    resultCount.textContent = `Results Found: ${results.length}`;
  }

  // Display a message if no records match the search.
  if (feedbackMessage) {
    feedbackMessage.textContent =
      results.length === 0
        ? "No Pixelmon records found. Try another search."
        : "";
  }

  console.log("Pixelmon cards rendered:", results.length);
}

// ==================================================
// FORM SUBMISSION
// ==================================================

// Handle form submission.
function handleSearchSubmit(event) {

  // Prevent the browser from refreshing the page.
  event.preventDefault();

  // Get the search text entered by the user.
  const query = searchQuery.value;

  // Find records that match the search.
  const filteredResults = searchPixelmon(
    pixelmonRecords,
    query
  );

  // Display the matching records.
  renderPixelmon(filteredResults);
}