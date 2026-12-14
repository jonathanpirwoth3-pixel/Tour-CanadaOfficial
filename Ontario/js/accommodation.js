const container = document.getElementById("hotel-container");
const hotelSearchForm = document.getElementById("hotelSearchForm");
const hotelSearchInput = document.getElementById("hotel-search");

// Display hotel cards
function displayHotels(hotelList) {
    container.innerHTML = "";

    hotelList.forEach(hotel => {
        // Just add a heading element if it's a place label
        if (hotel.place) {
            const title = document.createElement("h2");
            title.textContent = hotel.place;
            container.appendChild(title);
            return;
        }

        const card = document.createElement("div");
        card.className = "hotel-card";

        card.innerHTML = `
            <img
                src="${window.REGION_PATH}/${hotel.image}"
                alt="${hotel.name}"
                class="hotel-image"
                loading="lazy"
            >

            <div class="hotel-info">
                <h2>${hotel.name}</h2>

                <p>${hotel.description}</p>

                <p>
                    <strong>Address:</strong>
                    <a href="${hotel.addressLink}"
                       target="_blank"
                       class="hotel-button"
                       rel="noopener noreferrer">
                        ${hotel.address}
                    </a>
                </p>

                <a
                    href="${hotel.website}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="hotel-button"
                >
                    Visit Website
                </a>

                <div class="image-credit">
                    <p><strong>Rates:</strong> Starting from ${hotel.startingPrice || "Contact hotel"} / night</p>
                    <p><strong>Nearby Attractions:</strong> ${hotel.nearbyAttractions || "Not specified"}</p>
                    <p><strong>Nearby Amusement:</strong> ${hotel.nearbyAmusement || "Not specified"}</p>
                    <p><strong>Nearby Features:</strong> ${hotel.nearbyFeatures || "Not specified"}</p>
                </div>
            </div>
        `;

        container.appendChild(card);
    });
}

// Search hotels by place heading, name, address, or description
function searchHotels() {
    const query = hotelSearchInput.value.toLowerCase().trim();

    if (!query) {
        displayHotels(hotels);
        return;
    }

    const exactPlaceResults = [];
    const secondaryResults = [];
    let currentPlace = null;
    let currentSectionHotels = [];

    function matches(value) {
        if (!value) return false;
        const searchableText = Array.isArray(value)
            ? value.join(" ")
            : String(value);
        return searchableText.toLowerCase().includes(query);
    }

    function finishSection() {
        if (!currentPlace) return;

        const placeMatches = matches(currentPlace.place);

        if (placeMatches) {
            // Put direct city matches into the priority bucket
            exactPlaceResults.push(currentPlace, ...currentSectionHotels);
        } else {
            const matchingHotels = currentSectionHotels.filter(hotel =>
                matches(hotel.name) ||
                matches(hotel.address) ||
                matches(hotel.description) ||
                matches(hotel.nearbyAttractions) ||
                matches(hotel.nearbyAmusement) ||
                matches(hotel.nearbyFeatures)
            );

            if (matchingHotels.length > 0) {
                secondaryResults.push(currentPlace, ...matchingHotels);
            }
        }
    }

    hotels.forEach(item => {
        if (item.place) {
            finishSection();
            currentPlace = item;
            currentSectionHotels = [];
        } else {
            currentSectionHotels.push(item);
        }
    });

    finishSection();

    // Exact city matches render first, followed by hotels mentioning the term in descriptions/features
    displayHotels([...exactPlaceResults, ...secondaryResults]);
}

// Search when the visitor submits the form
hotelSearchForm.addEventListener("submit", function(event) {
    event.preventDefault();
    searchHotels();
});

// Update results as the visitor types
hotelSearchInput.addEventListener("input", searchHotels);

// Show every hotel when the page first loads
displayHotels(hotels);
