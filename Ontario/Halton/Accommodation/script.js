const hotels = [
    // ==================================================
    // OAKVILLE
    // ==================================================

    { place: "Oakville" },

    {
        name: "Sandman Hotel Oakville",
        image: "SandmanHotelOakville.webp",
        description: "Sandman Hotel Oakville offers a contemporary retreat along the QEW corridor, where spacious accommodation meets the convenience of having two distinct dining experiences under one roof. Its location on the Oakville–Burlington border makes it an especially useful base for exploring the western GTA, while the property's indoor pool and suite-style room options give longer stays a more relaxed, residential feel. Guests can move between a quiet room, a steakhouse dinner and a casual late-night meal without having to leave the building.",
        website: "https://www.sandmanhotels.com/",
        address: "3451 South Service Road West, Oakville, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=Sandman+Hotel+Oakville",
        startingPrice: "$180 CAD",
        nearbyAttractions: ["Bronte Creek Provincial Park", "Bronte Heritage Waterfront Park", "Oakville Museum"],
        nearbyAmusement: ["Cineplex Oakville and VIP Cinemas"],
        nearbyFeatures: ["Oakville Entertainment Centrum", "Dorval Crossing", "Bronte Village"]
    },

    {
        name: "Holiday Inn Oakville Centre by IHG",
        image: "HolidayInnOakvilleCentre.webp",
        description: "Positioned near the heart of Oakville, this Holiday Inn combines the convenience of a central business hotel with access to one of the town's most established downtown districts. Its location near Oakville GO makes it particularly appealing to visitors who want to explore Toronto without relying entirely on a car. Beyond the hotel, the character of downtown Oakville unfolds through heritage streets, independent boutiques, waterfront dining and a picturesque harbour, giving guests a genuine sense of the community rather than just another highway stop.",
        website: "https://www.ihg.com/holidayinn/hotels/us/en/oakville/yyzoc/hoteldetail",
        address: "590 Argus Road, Oakville, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=Holiday+Inn+Oakville+Centre",
        startingPrice: "$185 CAD",
        nearbyAttractions: ["Oakville Museum", "Bronte Heritage Waterfront Park", "Gairloch Gardens"],
        nearbyAmusement: ["Film.Ca Cinemas"],
        nearbyFeatures: ["Oakville GO Station", "Downtown Oakville", "Oakville Place"]
    },

    {
        name: "Holiday Inn & Suites Oakville at Bronte by IHG",
        image: "HolidayInnOakvilleBronte.webp",
        description: "Set in Oakville's Bronte corridor, this hotel offers a comfortable gateway between the GTA and Niagara's wine and waterfront destinations. Its appeal lies in its position near the historic Bronte Village, where a working harbour, independent restaurants and Lake Ontario's shoreline create a distinctly different atmosphere from the surrounding commercial districts. Inside, the property provides a polished full-service stay, with an indoor pool and restaurant that make returning to the hotel after a day of exploring feel like part of the experience.",
        website: "https://www.ihg.com/holidayinn/hotels/us/en/oakville/yyzob/hoteldetail",
        address: "2525 Wyecroft Road, Oakville, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=Holiday+Inn+Suites+Oakville+at+Bronte",
        startingPrice: "$190 CAD",
        nearbyAttractions: ["Bronte Creek Provincial Park", "Bronte Heritage Waterfront Park", "Shell Park"],
        nearbyAmusement: ["Cineplex Oakville and VIP Cinemas"],
        nearbyFeatures: ["Bronte Village", "Oakville Entertainment Centrum", "Bronte GO Station"]
    },

    {
        name: "Hilton Garden Inn Toronto/Oakville",
        image: "HiltonGardenInnOakville.webp",
        description: "Hilton Garden Inn Toronto/Oakville occupies a strategic position near the Oakville–Mississauga boundary, making it a convenient address for travellers moving between Toronto's western suburbs and the broader GTA. The property balances the familiarity of an established Hilton stay with a location close to Oakville's corporate parks, shopping destinations and major highway connections. Its Garden Grille restaurant and indoor leisure facilities give guests a comfortable place to settle in rather than treating the hotel as merely a place to sleep between appointments.",
        website: "https://www.hilton.com/en/hotels/yyzokgi-hilton-garden-inn-toronto-oakville/",
        address: "2774 South Sheridan Way, Oakville, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=Hilton+Garden+Inn+Toronto+Oakville",
        startingPrice: "$205 CAD",
        nearbyAttractions: ["Rattray Marsh Conservation Area", "Jack Darling Memorial Park", "Gairloch Gardens"],
        nearbyAmusement: ["Cineplex Winston Churchill and VIP"],
        nearbyFeatures: ["Clarkson Crossing", "Winston Park business district", "South Oakville shopping district"]
    },

    {
        name: "Homewood Suites by Hilton Toronto Oakville",
        image: "HomewoodSuitesOakville.webp",
        description: "Designed around the idea that a hotel stay can feel more like having a home away from home, Homewood Suites Toronto Oakville gives guests room to establish their own routine. Its all-suite accommodation provides separate living space and full kitchens, making it particularly suited to families, extended business assignments and visitors spending more than a few nights in the region. Located within Oakville's Winston Park and Entertainment Centrum area, the property places dining, shopping and entertainment close at hand while maintaining the independence of a residential-style stay.",
        website: "https://www.hilton.com/en/hotels/yyzokhw-homewood-suites-toronto-oakville/",
        address: "2095 Winston Park Drive, Oakville, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=Homewood+Suites+by+Hilton+Toronto+Oakville",
        startingPrice: "$260 CAD",
        nearbyAttractions: ["Joshua Creek Heritage Art Centre", "Bronte Creek Provincial Park", "Iroquois Shoreline Woods"],
        nearbyAmusement: ["Cineplex Winston Churchill and VIP", "Putting Edge Oakville"],
        nearbyFeatures: ["Oakville Entertainment Centrum", "Winston Park business district", "Winston Churchill shopping corridor"]
    },
    // ==================================================
    // BURLINGTON
    // ==================================================

    { place: "Burlington" },

    {
        name: "The Pearle Hotel & Spa, Autograph Collection",
        image: "PearleHotelBurlington.webp",
        description: "Rising along the shores of Lake Ontario in historic downtown Burlington, The Pearle is a destination hotel inspired by the atmosphere of a modern lakeside retreat. Its architecture, natural wood finishes and expansive windows create an understated sense of luxury, while selected suites offer beautiful views across the water. The experience extends beyond the guestrooms through the signature Pearle Spa, its traditional Hammam steam experience, indoor pool and Isabelle Restaurant, where Mediterranean-inspired dining meets the waterfront. It is one of Halton's most distinctive addresses for a special occasion or a luxurious escape.",
        website: "https://www.thepearlehotel.ca/",
        address: "3 Elizabeth Street, Burlington, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=The+Pearle+Hotel+Burlington",
        startingPrice: "$270 CAD",
        nearbyAttractions: ["Spencer Smith Park", "Brant Street Pier", "Joseph Brant Museum"],
        nearbyAmusement: ["Burlington Performing Arts Centre", "Art Gallery of Burlington"],
        nearbyFeatures: ["Downtown Burlington", "Burlington Waterfront Trail", "Brant Street shopping district"]
    },

    {
        name: "Waterfront Hotel Downtown Burlington",
        image: "WaterfrontHotelBurlington.webp",
        description: "Waterfront Hotel Downtown Burlington places guests directly beside the city's most recognizable stretch of Lake Ontario shoreline. The setting is its greatest distinction: the waterfront promenade, Brant Street Pier and Spencer Smith Park are practically part of the hotel's surroundings, giving visitors an opportunity to experience Burlington on foot rather than from behind a steering wheel. Its lake-facing atmosphere and central location make it particularly appealing for weekend visitors, couples and travellers looking to combine a hotel stay with downtown restaurants, festivals and lakeside walks.",
        website: "https://www.waterfronthotelburlington.com/",
        address: "2020 Lakeshore Road, Burlington, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=Waterfront+Hotel+Downtown+Burlington",
        startingPrice: "$195 CAD",
        nearbyAttractions: ["Spencer Smith Park", "Brant Street Pier", "Joseph Brant Museum"],
        nearbyAmusement: ["Burlington Performing Arts Centre", "Art Gallery of Burlington"],
        nearbyFeatures: ["Downtown Burlington", "Burlington Waterfront Trail", "Brant Street shops and restaurants"]
    },

    {
        name: "Hampton Inn & Suites by Hilton Burlington Toronto",
        image: "HamptonInnBurlington.webp",
        description: "Located along Appleby Line, Hampton Inn & Suites Burlington offers a modern and relaxed base for exploring the western GTA. Its position provides convenient access to Burlington's business districts and the highway network connecting Toronto, Hamilton and Niagara. Guests can enjoy a comfortable contemporary setting with an indoor heated pool and the convenience of complimentary breakfast before heading out to explore the region. For visitors who prefer a dependable full-service chain experience without paying waterfront resort prices, this property offers a practical alternative.",
        website: "https://www.hilton.com/en/hotels/yhmbuhx-hampton-suites-burlington-toronto/",
        address: "1215 Appleby Line, Burlington, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=Hampton+Inn+Suites+Burlington+Toronto",
        startingPrice: "$190 CAD",
        nearbyAttractions: ["Bronte Creek Provincial Park", "Ireland House Museum", "Kerncliff Park"],
        nearbyAmusement: ["Cineplex Burlington"],
        nearbyFeatures: ["Appleby Village", "Appleby GO Station", "Burlington's Appleby business district"]
    },

    {
        name: "Homewood Suites by Hilton Burlington",
        image: "HomewoodSuitesBurlington.webp",
        description: "Homewood Suites by Hilton Burlington is built for travellers who want the freedom and space of an apartment without giving up the conveniences of a hotel. Its all-suite accommodation brings full kitchens and separate living areas into the experience, making it particularly attractive for families, relocations and extended business visits. Set near the Burlington–Oakville border, the property offers convenient access to both communities while keeping guests close to Bronte Creek's natural landscapes and the region's commercial centres. It is a particularly useful choice for anyone planning to make Burlington a temporary home rather than a brief stop.",
        website: "https://www.hilton.com/en/hotels/ontbuhw-homewood-suites-burlington/",
        address: "975 Syscon Road, Burlington, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=Homewood+Suites+by+Hilton+Burlington",
        startingPrice: "$225 CAD",
        nearbyAttractions: ["Bronte Creek Provincial Park", "Joseph Brant Museum", "Burlington Waterfront"],
        nearbyAmusement: ["Club 54 Comedy Club"],
        nearbyFeatures: ["Burlington Convention Centre", "Burloak Marketplace", "Appleby business district"]
    },

    {
        name: "Best Western Plus Burlington Inn & Suites",
        image: "BestWesternPlusBurlington.webp",
        description: "Best Western Plus Burlington Inn & Suites offers a comfortable, well-connected stay for visitors who want to explore Burlington and the surrounding communities without being tied to a downtown hotel. Its position near the QEW makes it convenient for regional road trips, while its suite-oriented accommodation and indoor pool add a more relaxed dimension to the experience. The property is especially suited to families and road travellers who appreciate having shopping, restaurants and Burlington's waterfront attractions within a manageable drive.",
        website: "https://www.bestwestern.com/",
        address: "2412 Queensway Drive, Burlington, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=Best+Western+Plus+Burlington+Inn+Suites",
        startingPrice: "$185 CAD",
        nearbyAttractions: ["Spencer Smith Park", "Joseph Brant Museum", "Burlington Beach"],
        nearbyAmusement: ["Burlington Performing Arts Centre"],
        nearbyFeatures: ["Burlington Centre", "Downtown Burlington", "Burlington GO Station"]
    },
    // ==================================================
    // MILTON
    // ==================================================

    { place: "Milton" },

    {
        name: "Home2 Suites by Hilton Milton Ontario",
        image: "Home2SuitesMilton.webp",
        description: "Home2 Suites by Hilton Milton brings a contemporary extended-stay concept to one of Halton's fastest-growing communities. Its modern suite layouts are designed around flexibility, with kitchen facilities and living space that make it easier to settle in for several days or longer. The hotel's location provides a convenient starting point for visitors exploring Milton's growing commercial district, the Niagara Escarpment and the surrounding conservation areas. It is particularly appealing to families and travellers who want the independence of a self-contained suite alongside familiar hotel services.",
        website: "https://www.hilton.com/en/hotels/yyzmtht-home2-suites-milton-ontario/",
        address: "8490 Parkhill Drive, Milton, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=Home2+Suites+by+Hilton+Milton+Ontario",
        startingPrice: "$190 CAD",
        nearbyAttractions: ["Rattlesnake Point Conservation Area", "Kelso Conservation Area", "Milton Historical Society"],
        nearbyAmusement: ["Mattamy National Cycling Centre", "Cineplex Milton"],
        nearbyFeatures: ["Toronto Premium Outlets", "Milton Sports Park", "Milton business district"]
    },

    {
        name: "Best Western Milton",
        image: "BestWesternMilton.webp",
        description: "Best Western Milton offers a convenient base for visitors travelling through Halton's western communities, with quick access to Highway 401 and Milton's growing commercial district. Unlike a purely highway-focused stopover, the property has an on-site restaurant, Journey's Cuisine, giving guests a dining option without needing to leave after a long day on the road. Its indoor pool and practical accommodation make it a useful choice for families, business travellers and visitors exploring the nearby Niagara Escarpment.",
        website: "https://www.bestwestern.com/",
        address: "161 Chisholm Drive, Milton, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=Best+Western+Milton+Ontario",
        startingPrice: "$165 CAD",
        nearbyAttractions: ["Kelso Conservation Area", "Rattlesnake Point Conservation Area", "Milton Historical Society"],
        nearbyAmusement: ["Mattamy National Cycling Centre", "Cineplex Milton"],
        nearbyFeatures: ["Milton Mall", "Downtown Milton", "Milton GO Station"]
    },
    // ==================================================
    // HALTON HILLS
    // ==================================================

    { place: "Halton Hills" },

    {
        name: "Best Western Halton Hills",
        image: "BestWesternHaltonHills.webp",
        description: "Best Western Halton Hills provides a comfortable base in Georgetown, one of Halton's established small-town communities. Rather than the atmosphere of a large urban hotel district, this property offers visitors a quieter setting with convenient access to the historic downtown, local parks and the surrounding countryside. Its position along Guelph Street makes regional driving straightforward, while complimentary breakfast and on-site parking add practical value for road travellers. For guests exploring Georgetown, Acton and the surrounding Escarpment countryside, it offers a convenient place to return to at the end of the day.",
        website: "https://www.bestwestern.com/",
        address: "365 Guelph Street, Georgetown, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=Best+Western+Halton+Hills+Georgetown",
        startingPrice: "$175 CAD",
        nearbyAttractions: ["Dominion Gardens Park", "Hungry Hollow Trail", "Limehouse Conservation Area"],
        nearbyAmusement: ["Georgetown Fairgrounds"],
        nearbyFeatures: ["Historic Downtown Georgetown", "Georgetown Market Place", "Georgetown GO Station"]
    },

];
