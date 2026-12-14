const container = document.getElementById("region-options");

options.forEach(option => {
    // Automatically point Accommodation, Amusement, and Attractions to the shared templates
    let targetLink = option.link;
    const titleLower = option.title.toLowerCase();

    if (titleLower.includes("accommodation") || titleLower.includes("accomodation")) {
        targetLink = `Accommodation.html?region=${window.CURRENT_REGION}`;
    } else if (titleLower.includes("amusement") || titleLower.includes("amusment")) {
        targetLink = `Amusement.html?region=${window.CURRENT_REGION}`;
    } else if (titleLower.includes("attraction")) {
        targetLink = `Attractions.html?region=${window.CURRENT_REGION}`;
    }

    container.innerHTML += `
        <div class="region-option">

            <a href="${targetLink}">
                <img
                    src="${window.REGION_HOME_PATH}/${option.image}"
                    alt="${option.title}"
                    loading="lazy"
                >
            </a>

            <h2>${option.title}</h2>

            <div class="image-credit">
                <p>Image Title: ${option.imageTitle}</p>
                <p>Photo by: ${option.imageAuthor}</p>
                <p>
                    License:
                    <a href="${option.licenseLink}" target="_blank">
                        ${option.imageLicense}
                    </a>
                </p>
                <p>Source: Wikimedia Commons</p>
                <p>
                    Link:
                    <a href="${option.imageSource}" target="_blank">
                        Click here to view image source
                    </a>
                </p>
            </div>

        </div>
    `;
});
if (
    titleLower.includes("accommodation") ||
    titleLower.includes("accomodation") ||
    titleLower.includes("hotel") ||
    titleLower.includes("stay")
) {
    targetLink = `Accommodation.html?region=${window.CURRENT_REGION}`;
}
