const amusementContainer = document.getElementById("amusement-container");
const amusementSearchForm = document.getElementById("hotelSearchForm");
const amusementSearchInput = document.getElementById("hotel-search");

// Helper to format either an array or a string cleanly
function formatNearby(value) {
    if (!value || (Array.isArray(value) && value.length === 0)) {
        return "Not specified";
    }
    return Array.isArray(value) ? value.join(", ") : value;
}

// Display amusement attractions
function displayAmusementPlaces(places) {
    amusementContainer.innerHTML = "";

    if (places.length === 0) {
        amusementContainer.innerHTML = `
            <p class="no-results">No attractions found. Try another search.</p>
        `;
        return;
    }

    places.forEach(place => {
        // Render section heading if the item is a place label
        if (place.place) {
            const title = document.createElement("h2");
            title.classList.add("place-title");
            title.textContent = place.place;
            amusementContainer.appendChild(title);
            return;
        }

        const card = document.createElement("div");
        card.classList.add("amusement-card");

        card.innerHTML = `
            <img src="${place.image}" alt="${place.name}" loading="lazy">

            <div class="amusement-info">
                <h2>${place.name}</h2>
                <p>${place.description}</p>
                <p><strong>Location:</strong> ${place.location}</p>

                <a class="amusement-button"
                   href="${place.website}"
                   target="_blank"
                   rel="noopener noreferrer">
                    Learn More
                </a>

                <a class="amusement-location"
                   href="${place.locationLink}"
                   target="_blank"
                   rel="noopener noreferrer">
                    View Directions
                </a>
            </div>

            <div class="image-credit">
                <p><strong>Nearby Amusement:</strong> ${formatNearby(place.nearbyAmusement)}</p>
                <p><strong>Nearby Attractions:</strong> ${formatNearby(place.nearbyAttractions)}</p>
                <p><strong>Nearby Features:</strong> ${formatNearby(place.nearbyFeatures)}</p>
                <p><strong>Nearby Hotels:</strong> ${formatNearby(place.nearbyHotels)}</p>
            </div>
        `;

        amusementContainer.appendChild(card);
    });
}

// Measures how many character edits apart two words are (for typo tolerance)
function getEditDistance(a, b) {
    const matrix = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            matrix[i][j] = Math.min(
                matrix[i - 1][j] + 1,
                matrix[i][j - 1] + 1,
                matrix[i - 1][j - 1] + cost
            );
        }
    }
    return matrix[a.length][b.length];
}

// Checks for direct substring matches OR close spelling matches
function fuzzyMatch(value, query, allowTypos = true) {
    if (!value) return false;
    const text = (Array.isArray(value) ? value.join(" ") : String(value)).toLowerCase();

    // 1. Direct match
    if (text.includes(query)) return true;

    // 2. Typo tolerance for words at least 4 characters long
    if (!allowTypos || query.length < 4) return false;

    const queryWords = query.split(/\s+/);
    const targetWords = text.split(/[\s,.-]+/);

    return queryWords.every(qWord => {
        if (qWord.length < 4) return text.includes(qWord);
        const maxTypos = qWord.length >= 7 ? 2 : 1;

        return targetWords.some(tWord => {
            if (Math.abs(tWord.length - qWord.length) > maxTypos) return false;
            return getEditDistance(qWord, tWord) <= maxTypos;
        });
    });
}

// Search by place heading, exact/fuzzy attraction name, location, description, or nearby fields
function searchAmusementPlaces() {
    const query = amusementSearchInput.value.toLowerCase().trim();

    if (!query) {
        displayAmusementPlaces(amusementPlaces);
        return;
    }

    const exactPlaceResults = [];
    const exactNameResults = [];
    const secondaryResults = [];

    let currentPlace = null;
    let currentSectionPlaces = [];

    function finishSection() {
        const placeMatches = currentPlace && fuzzyMatch(currentPlace.place, query, true);

        if (placeMatches) {
            // Priority 1: The city/place heading matches
            exactPlaceResults.push(currentPlace, ...currentSectionPlaces);
            return;
        }

        const nameMatches = [];
        const otherMatches = [];

        currentSectionPlaces.forEach(item => {
            if (fuzzyMatch(item.name, query, true)) {
                // Priority 2: The attraction's name matches (exact or slight typo)
                nameMatches.push(item);
            } else if (
                fuzzyMatch(item.location, query, true) ||
                fuzzyMatch(item.description, query, false) ||
                fuzzyMatch(item.nearbyAmusement, query, false) ||
                fuzzyMatch(item.nearbyAttractions, query, false) ||
                fuzzyMatch(item.nearbyFeatures, query, false) ||
                fuzzyMatch(item.nearbyHotels, query, false)
            ) {
                // Priority 3: Location, description, or nearby items match
                otherMatches.push(item);
            }
        });

        if (nameMatches.length > 0) {
            if (currentPlace) exactNameResults.push(currentPlace);
            exactNameResults.push(...nameMatches);
        }

        if (otherMatches.length > 0) {
            if (currentPlace) secondaryResults.push(currentPlace);
            secondaryResults.push(...otherMatches);
        }
    }

    amusementPlaces.forEach(item => {
        if (item.place) {
            finishSection();
            currentPlace = item;
            currentSectionPlaces = [];
        } else {
            currentSectionPlaces.push(item);
        }
    });

    finishSection();

    displayAmusementPlaces([
        ...exactPlaceResults,
        ...exactNameResults,
        ...secondaryResults
    ]);
}

// Connect the search bar
amusementSearchForm.addEventListener("submit", function(event) {
    event.preventDefault();
    searchAmusementPlaces();
});

amusementSearchInput.addEventListener("input", searchAmusementPlaces);

// Show all attractions when the page loads
displayAmusementPlaces(amusementPlaces);
