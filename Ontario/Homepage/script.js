const places = [
    {
        title: "Toronto",
        image: "Toronto.webp",
        link: "../Region.html?region=Toronto",
        description: `
        Areas: Toronto, Scarborough, North York, Etobicoke, York, East York`,
        imageTitle: "Toronto City Skyline",
        imageAuthor: "Jerry Steinfield",
        imageSource: "https://commons.wikimedia.org/wiki/File:Toronto_City_Skyline.jpg",
        imageLicense: "CC BY 4.0",
        licenseLink: "https://creativecommons.org/licenses/by/4.0/deed.en"
    },
    {
        title: "York Region",
        image: "YorkRegion.webp",
        link: "../Region.html?region=YorkRegion",
        description: `
           Markham, Vaughan, Richmond Hill, Newmarket, Aurora, Whitchurch-Stouffville, East Gwillimbury, Georgina, King
            `,
        imageTitle: "AlpenFury in Canada's Wonderland",
        imageAuthor: "K2HWY",
        imageSource: "https://commons.wikimedia.org/wiki/File:AlpenFury_in_Canada%27s_Wonderland_01.jpg",
        imageLicense: "CC BY 4.0",
        licenseLink: "https://creativecommons.org/licenses/by/4.0/deed.en"
    },
    {
        title: "Durham Region",
        image: "CanadianAutomotiveMuseum.webp",
        link: "../Region.html?region=DurhamRegion",
        description: `
        Pickering, Ajax, Whitby, Oshawa, Bowmanville, Courtice, Newcastle, Port Perry, Uxbridge, Beaverton, Cannington, Brooklin
        `,
        imageTitle: "Canadian Automotive Museum",
        imageAuthor: "Brandon",
        imageSource: "https://www.pexels.com/photo/vintage-cars-in-a-well-lighted-room-175568/",
    },
    {
        title: "Peel Region",
        image: "",
        link: "../Region.html?region=PeelRegion",
        description: `Mississauga: Port Credit, Streetville, Cooksville. 
        Brampton:Downtown Brampton, Heart Lake.
        Caledon: Bolton, Caledon East, Inglewood.`,
        imageTitle: "",
        imageAuthor: "",
        imageSource: "",
    },
    {
        title: "Nigara Falls",
        image: "",
        link: "../Region.html?region=Nigara",
        description: `Niagara Falls, St. Catharines, Welland, Niagara-on-the-Lake, Fort Erie, Grimsby, Lincoln, Thorold.`,
        imageTitle: "",
        imageAuthor: "",
        imageSource: "",
    },
    {
        title: "Halton Region",
        image: "",
        link: "../Region.html?region=Halton",
        description: `Oakville, Burlington, Milton, Halton Hills.`,
        imageTitle: "",
        imageAuthor: "",
        imageSource: "",
    },
    {
        title: "Waterloo Region",
        image: "waterloo.webp",
        link: "../Region.html?region=Waterloo",
        description: "Kitchener, Cambridge and Waterloo",
        imageTitle: "",
        imageAuthor: "",
        imageSource: "",
    }
];

const container = document.getElementById("places");

places.forEach(place => {
    container.innerHTML += `
        <div class="place">

            <a href="${place.link ?? "#"}">
                <img src="${place.image}" alt="${place.title}" loading="lazy" decoding="async">
            </a>

            <div class="place-info">
                <h2>${place.title}</h2>
                <p>${place.description ?? ""}</p>
            </div>

            ${
        place.imageAuthor
            ? `
                    <div class="image-credit">
                    <p>Image Title: ${place.imageTitle}</p>
                        <p>Photo by: ${place.imageAuthor}</p>

                        <p>
                            License:
                            <a href="${place.licenseLink}" target="_blank">
                                ${place.imageLicense}
                            </a>
                        </p>

                        <p>Source: Wikimedia Commons</p>

                        <p>
                            Link:
                            <a href="${place.imageSource}" target="_blank">
                                Click here to view image source
                            </a>
                        </p>
                    </div>
                    `
            : ""
    }

        </div>
    `;
});

document.querySelectorAll("#places .place").forEach(card => {
    const destinationLink = card.querySelector(":scope > a");
    if (!destinationLink) return;

    card.style.cursor = "pointer";

    card.addEventListener("click", function(event) {
        if (event.target.closest(".image-credit a")) {
            return;
        }
        window.location.href = destinationLink.href;
    });
});
