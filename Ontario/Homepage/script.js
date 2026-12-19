/*
    {
        title: "",
        image: "",
        link: "../Region.html?region=",
        description: ``,
        imageTitle: "",
        imageAuthor: "",
        imageSource: "",
        imageLicense: "",
        licenseLink: ""
    },
*/

const places = [
    {
        title: "Toronto",
        image: "Toronto.webp",
        link: "../Region.html?region=Toronto",
        areas: "Areas: Downtown Toronto, Scarborough, North York, Etobicoke, York, East York",
        description: "Experience towering skylines, electric nightlife, iconic attractions, and endless city adventures.",
        majorAmusements: "The Rec Room, Activate Games, Sandbox VR, Pursuit OCR",
        majorAttractions: "CN Tower, Ripley's Aquarium, Royal Ontario Museum, Toronto Islands"
    },
    {
        title: "Niagara Region",
        image: "Niagara.webp",
        link: "../Region.html?region=Niagara",
        areas: "Areas: Niagara Falls, Niagara-on-the-Lake, St. Catharines, Welland, Fort Erie",
        description: "Witness roaring waterfalls, thrilling attractions, and breathtaking vineyard escapes.",
        majorAmusements: "Niagara SkyWheel, Fallsview Indoor Waterpark, Great Wolf Lodge, Niagara Speedway",
        majorAttractions: "Niagara Falls, Clifton Hill, Niagara-on-the-Lake Wineries, Journey Behind the Falls"
    },
    {
        title: "Ottawa",
        image: "Ottawa.webp",
        link: "../Region.html?region=Ottawa",
        areas: "Areas: Downtown Ottawa, ByWard Market, Kanata, Nepean, Orléans",
        description: "Explore grand landmarks, vibrant markets, scenic waterways, and Canada's rich history.",
        majorAmusements: "Funhaven, Flying Squirrel, Putting Edge, VR Adventures Zone",
        majorAttractions: "Parliament Hill, Rideau Canal, ByWard Market, Canadian Museum of History"
    },
    {
        title: "Muskoka District",
        image: "Muskoka.webp",
        link: "../Region.html?region=Muskoka",
        areas: "Areas: Bracebridge, Gravenhurst, Huntsville, Port Carling, Bala",
        description: "Escape to sparkling lakes, luxury cottages, stunning landscapes, and unforgettable outdoor adventures.",
        majorAmusements: "Santa's Village, Treetop Trekking Huntsville, Zig Zag Escape Rooms",
        majorAttractions: "Lake Muskoka, Arrowhead Provincial Park, Muskoka Steamships, High Falls"
    },
    {
        title: "York Region",
        image: "YorkRegion.webp",
        link: "../Region.html?region=YorkRegion",
        areas: "Areas: Vaughan, Markham, Richmond Hill, Newmarket, Aurora, King",
        description: "Discover massive theme parks, exciting attractions, premium shopping, and incredible food scenes.",
        majorAmusements: "Canada's Wonderland, LEGOLAND Discovery Centre, Joyride 150, Reptilia Zoo",
        majorAttractions: "Vaughan Mills, Pacific Mall, Main Street Unionville, Kortright Centre"
    },
    {
        title: "Peel Region",
        image: "PeelRegion.webp",
        link: "../Region.html?region=PeelRegion",
        areas: "Areas: Mississauga, Brampton, Caledon",
        description: "Experience buzzing city life, beautiful waterfront escapes, and extraordinary natural landscapes.",
        majorAmusements: "Playdium, The Rec Room Square One, Wet'n'Wild Toronto, GlowZone 360",
        majorAttractions: "Square One, Port Credit, Cheltenham Badlands, Gage Park"
    },
    {
        title: "Simcoe County",
        image: "SimcoeCounty.webp",
        link: "../Region.html?region=Simcoe",
        areas: "Areas: Barrie, Orillia, Collingwood, Wasaga Beach, Midland, Innisfil",
        description: "Conquer mountain slopes, race alpine coasters, and escape to endless sandy beaches.",
        majorAmusements: "Plunge! Aquatic Centre, Ridge Runner Mountain Coaster, X-Play Trampoline Park, Splash ON",
        majorAttractions: "Wasaga Beach, Blue Mountain Village, Horseshoe Resort, Sainte-Marie among the Hurons"
    },
    {
        title: "Frontenac County (Kingston)",
        image: "FrontenacCounty.webp",
        link: "../Region.html?region=Kingston",
        areas: "Areas: Kingston, Wolfe Island, South Frontenac, Sharbot Lake",
        description: "Discover historic fortresses, legendary waterfronts, and spectacular island adventures.",
        majorAmusements: "The Fun Zone Kingston, Improbable Escapes, Putting Edge Kingston",
        majorAttractions: "Fort Henry, Thousand Islands Cruises, Kingston Penitentiary Tours, Wolfe Island"
    },
    {
        title: "Prince Edward County",
        image: "PrinceEdwardCounty.webp",
        link: "../Region.html?region=PrinceEdwardCounty",
        areas: "Areas: Picton, Wellington, Bloomfield, Sandbanks",
        description: "Unwind among golden dunes, turquoise waters, charming towns, and stunning wineries.",
        majorAmusements: "Caddy Shack Mini Golf, Mustang Drive-In, PEC Lavender & Alpaca Farms",
        majorAttractions: "Sandbanks Provincial Park, Lake on the Mountain, Waupoos Wineries, Picton Main Street"
    },
    {
        title: "Waterloo Region",
        image: "WaterlooRegion.webp",
        link: "../Region.html?region=Waterloo",
        areas: "Areas: Kitchener, Waterloo, Cambridge, St. Jacobs, Elmira",
        description: "Explore vibrant markets, magical butterfly gardens, exciting festivals, and outdoor adventures.",
        majorAmusements: "Bingemans Big Splash, Chicopee Tube Park, Ctrl V Virtual Reality, Sky Zone Kitchener",
        majorAttractions: "St. Jacobs Farmers' Market, Cambridge Butterfly Conservatory, Victoria Park, Elora Quarry"
    }
];


const container = document.getElementById("places");
const searchInput = document.getElementById("searchInput");

// Helper: Counts how many letter edits separate two words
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

// Helper: Checks if a query matches a text field (including typos)
function isFuzzyMatch(text, query) {
    if (!text) return false;
    if (text.includes(query)) return true; // Exact match

    // Split text into individual words to check for typos
    const words = text.split(/[\s,.-]+/);
    // Allow 1 typo for short words (4-6 letters), 2 typos for longer words (7+ letters)
    const maxTypos = query.length >= 7 ? 2 : query.length >= 4 ? 1 : 0;

    if (maxTypos === 0) return false;

    return words.some(word => {
        if (Math.abs(word.length - query.length) > maxTypos) return false;
        return getEditDistance(word, query) <= maxTypos;
    });
}

// Function to draw the cards
function renderPlaces(placesList) {
    container.innerHTML = "";

    if (placesList.length === 0) {
        container.innerHTML = `<p class="no-results">No places found matching your search.</p>`;
        return;
    }

    placesList.forEach(place => {
        container.innerHTML += `
            <div class="place">
                <a href="${place.link ?? "#"}">
                    <img src="${place.image}" alt="${place.title}" loading="lazy" decoding="async">
                </a>

                <div class="place-info">
                    <h2>${place.title}</h2>
                    <p>${place.areas ?? ""}</p>
                </div>

                <div class="image-credit">
                    ${place.description ? `<p>${place.description}</p>` : ""}
                    ${place.majorAmusements ? `<p><strong>Major Amusements:</strong> ${place.majorAmusements}</p>` : ""}
                    ${place.majorAttractions ? `<p><strong>Major Attractions:</strong> ${place.majorAttractions}</p>` : ""}
                </div>
            </div>
        `;
    });

    document.querySelectorAll("#places .place").forEach(card => {
        const destinationLink = card.querySelector(":scope > a");
        if (!destinationLink) return;

        card.style.cursor = "pointer";

        card.addEventListener("click", function(event) {
            if (event.target.closest("a")) return;
            window.location.href = destinationLink.href;
        });
    });
}

// Listen for typing in the search bar
if (searchInput) {
    searchInput.addEventListener("input", function() {
        const query = searchInput.value.toLowerCase().trim();

        if (!query) {
            renderPlaces(places);
            return;
        }

        const matchedPlaces = places
            .map(place => {
                const title = (place.title || "").toLowerCase();
                const areas = (place.areas || "").toLowerCase();
                const description = (place.description || "").toLowerCase();
                const attractions = (place.majorAttractions || "").toLowerCase();

                // Assign a priority score so exact title matches show first
                let score = 0;
                if (title === query) score = 100;
                else if (title.startsWith(query)) score = 80;
                else if (title.includes(query)) score = 60;
                else if (isFuzzyMatch(title, query)) score = 50;
                else if (isFuzzyMatch(areas, query)) score = 40;
                else if (isFuzzyMatch(attractions, query)) score = 30;
                else if (isFuzzyMatch(description, query)) score = 20;

                return { place, score };
            })
            .filter(item => item.score > 0)
            .sort((a, b) => b.score - a.score) // Highest score goes to the top
            .map(item => item.place);

        renderPlaces(matchedPlaces);
    });
}

// Show all places initially
renderPlaces(places);
