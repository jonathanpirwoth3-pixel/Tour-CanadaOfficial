const hotels = [

    { place: "Niagara Falls" },

    {
        name: "Sheraton Fallsview Hotel",
        image: "SheratonFallsview.webp",
        description: "A luxury Fallsview hotel with floor-to-ceiling windows and balconies in selected rooms overlooking Niagara Falls. Guests have direct indoor access to Fallsview Indoor Waterpark, Casino Niagara and the Falls Avenue entertainment district. Its location also puts Clifton Hill, Niagara City Cruises and the Niagara Parkway within easy reach.",
        website: "https://www.sheratonfallsview.com/",
        address: "5875 Falls Avenue, Niagara Falls, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=5875+Falls+Avenue+Niagara+Falls+Ontario",
        startingPrice: "$250 CAD",
        nearbyAttractions: ["Niagara Falls", "Niagara City Cruises", "Niagara Parks Butterfly Conservatory"],
        nearbyAmusement: ["Fallsview Indoor Waterpark", "Hershey's Chocolate World", "Clifton Hill"],
        nearbyFeatures: ["Fallsview rooms and balconies", "Direct indoor resort connections", "Outdoor pool and cabana experience"]
    },

    {
        name: "Niagara Falls Marriott Fallsview Hotel & Spa",
        image: "MarriottFallsview.webp",
        description: "An upscale hotel overlooking the Canadian Horseshoe Falls, with selected rooms offering panoramic waterfall views. The property features a full-service spa, indoor pool and Morton's Grille, creating a more indulgent getaway. Its location near Fallsview Casino Resort and the Niagara Falls Incline Railway makes exploring the surrounding entertainment district convenient.",
        website: "https://www.marriott.com/en-us/hotels/iagmc-niagara-falls-marriott-fallsview-hotel-and-spa/overview/",
        address: "6740 Fallsview Boulevard, Niagara Falls, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=6740+Fallsview+Boulevard+Niagara+Falls+Ontario",
        startingPrice: "$240 CAD",
        nearbyAttractions: ["Niagara Falls", "Skylon Tower", "Journey Behind the Falls"],
        nearbyAmusement: ["Fallsview Casino Resort", "Niagara Falls Convention Centre", "Clifton Hill"],
        nearbyFeatures: ["Falls-facing guest rooms", "Full-service spa", "Indoor swimming pool"]
    },

    {
        name: "Niagara Falls Marriott on the Falls",
        image: "MarriottOnTheFalls.webp",
        description: "A large Fallsview hotel known for its elevated views of Niagara Falls and its position close to the Niagara Falls Convention Centre. Selected rooms offer expansive windows overlooking the waterfalls, while the property features an indoor pool, fitness facilities and on-site dining. Its location is particularly useful for visitors wanting a full-service hotel within reach of the Fallsview attractions.",
        website: "https://www.marriott.com/en-us/hotels/iagmc-niagara-falls-marriott-fallsview-hotel-and-spa/overview/",
        address: "6755 Fallsview Boulevard, Niagara Falls, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=6755+Fallsview+Boulevard+Niagara+Falls+Ontario",
        startingPrice: "$220 CAD",
        nearbyAttractions: ["Niagara Falls", "Journey Behind the Falls", "Table Rock Centre"],
        nearbyAmusement: ["Fallsview Casino Resort", "Niagara Falls Convention Centre", "Niagara Parks attractions"],
        nearbyFeatures: ["Panoramic Fallsview rooms", "Indoor swimming pool", "Full-service hotel facilities"]
    },

    {
        name: "Hilton Niagara Falls/Fallsview Hotel & Suites",
        image: "HiltonNiagaraFalls.webp",
        description: "A prominent high-rise hotel offering rooms and suites with views of the Canadian Horseshoe Falls, American Falls or surrounding city. Selected suites feature fireplaces and whirlpool tubs. The hotel is directly connected to Fallsview Casino Resort and offers indoor swimming facilities, multiple dining options and convenient access to the entertainment district.",
        website: "https://www.hilton.com/en/hotels/iaghfhh-hilton-niagara-falls-fallsview-hotel-and-suites/",
        address: "6361 Fallsview Boulevard, Niagara Falls, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=6361+Fallsview+Boulevard+Niagara+Falls+Ontario",
        startingPrice: "$210 CAD",
        nearbyAttractions: ["Niagara Falls", "Skylon Tower", "Journey Behind the Falls"],
        nearbyAmusement: ["Fallsview Casino Resort", "Clifton Hill", "Niagara Falls Convention Centre"],
        nearbyFeatures: ["Fallsview suites", "Whirlpool and fireplace suite options", "Direct casino connection"]
    },

    {
        name: "The Brock Niagara Falls-Fallsview, Tapestry Collection by Hilton",
        image: "TheBrockNiagaraFalls.webp",
        description: "A historic hotel in the Falls Avenue entertainment district, combining traditional architecture with an upscale boutique atmosphere. Guests are steps from the waterfalls and can access nearby attractions through the resort's indoor connections. Its Rainbow Room dining experience and Fallsview Tea Room add a distinctive character that separates it from conventional high-rise hotels.",
        website: "https://www.hilton.com/en/hotels/iagbrup-the-brock-niagara-falls-fallsview/",
        address: "5685 Falls Avenue, Niagara Falls, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=5685+Falls+Avenue+Niagara+Falls+Ontario",
        startingPrice: "$190 CAD",
        nearbyAttractions: ["Niagara Falls", "Niagara Parks Power Station", "White Water Walk"],
        nearbyAmusement: ["Fallsview Indoor Waterpark", "Casino Niagara", "Clifton Hill"],
        nearbyFeatures: ["Historic hotel architecture", "Fallsview Tea Room", "Indoor entertainment connections"]
    },

    {
        name: "DoubleTree Fallsview Resort & Spa by Hilton Niagara Falls",
        image: "DoubleTreeFallsview.webp",
        description: "A resort-style property combining a quieter Fallsview setting with indoor leisure facilities and a full-service spa. Guests can enjoy its indoor pool, whirlpool and relaxation treatments, while selected accommodation overlooks the Niagara River or surrounding city. Its location provides convenient access to the Skylon Tower, Clifton Hill and the main Fallsview attractions.",
        website: "https://www.hilton.com/en/hotels/iagfd-dt-doubletree-fallsview-resort-and-spa-niagara-falls/",
        address: "6039 Fallsview Boulevard, Niagara Falls, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=6039+Fallsview+Boulevard+Niagara+Falls+Ontario",
        startingPrice: "$180 CAD",
        nearbyAttractions: ["Niagara Falls", "Skylon Tower", "Niagara Parks Floral Showhouse"],
        nearbyAmusement: ["Clifton Hill", "Fallsview Casino Resort", "Niagara Falls IMAX Theatre"],
        nearbyFeatures: ["Full-service spa", "Indoor pool and whirlpool", "Selected river-view accommodation"]
    },

    {
        name: "Sterling Inn & Spa",
        image: "SterlingInnSpa.webp",
        description: "A boutique hotel known for its spacious loft-style rooms, romantic atmosphere and distinctive in-room features such as fireplaces and whirlpool tubs in selected suites. Its full-service spa and AG Inspired Cuisine restaurant make the property particularly attractive for couples planning a special getaway. The hotel is within walking distance of Clifton Hill and the Fallsview tourist district.",
        website: "https://www.sterlingniagara.com/",
        address: "5195 Magdalen Street, Niagara Falls, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=5195+Magdalen+Street+Niagara+Falls+Ontario",
        startingPrice: "$170 CAD",
        nearbyAttractions: ["Niagara Falls", "Skylon Tower", "Niagara Parks Botanical Gardens"],
        nearbyAmusement: ["Clifton Hill", "Casino Niagara", "Fallsview Casino Resort"],
        nearbyFeatures: ["Loft-style accommodation", "Full-service spa", "AG Inspired Cuisine restaurant"]
    },

    {
        name: "Great Wolf Lodge Niagara Falls",
        image: "GreatWolfLodgeNiagara.webp",
        description: "A family destination built around a massive indoor waterpark featuring slides, wave pools, splash areas and water attractions for different age groups. The resort offers themed family suites, children's activities, an arcade and multiple dining options. Guests can enjoy a complete indoor holiday experience without depending on outdoor weather, making it especially popular with families.",
        website: "https://www.greatwolf.com/niagara",
        address: "3950 Victoria Avenue, Niagara Falls, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=3950+Victoria+Avenue+Niagara+Falls+Ontario",
        startingPrice: "$300 CAD",
        nearbyAttractions: ["Niagara Falls", "Whirlpool Aero Car", "White Water Walk"],
        nearbyAmusement: ["Great Wolf Indoor Waterpark", "Great Wolf Adventure Park", "Clifton Hill"],
        nearbyFeatures: ["100,000-square-foot indoor waterpark", "Themed family suites", "Indoor family entertainment"]
    },

    {
        name: "Americana Waterpark Resort & Spa",
        image: "AmericanaWaterpark.webp",
        description: "A family-focused resort featuring Waves Indoor Waterpark, with a beach-entry wave pool, water slides, splash attractions and areas for younger children. Its accommodation is designed for family holidays, while the on-site spa provides a separate relaxation experience for adults. The Lundy's Lane location offers convenient access to Niagara Falls and nearby family attractions.",
        website: "https://www.americananiagara.com/",
        address: "8444 Lundy's Lane, Niagara Falls, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=8444+Lundys+Lane+Niagara+Falls+Ontario",
        startingPrice: "$190 CAD",
        nearbyAttractions: ["Niagara Falls", "Niagara Falls History Museum", "Niagara Parks Botanical Gardens"],
        nearbyAmusement: ["Waves Indoor Waterpark", "Niagara Go-Karts", "Niagara Falls Fun Zone"],
        nearbyFeatures: ["Beach-entry wave pool", "Indoor waterslides", "Full-service spa"]
    },

    {
        name: "Best Western Plus Cairn Croft Hotel",
        image: "CairnCroftHotel.webp",
        description: "A distinctive hotel built around a tropical-style indoor courtyard, featuring a swimming pool, hot tubs and surrounding guest rooms. The property also has an arcade, indoor golf lounge and Doc Magilligan's Irish Pub, creating an entertainment-focused atmosphere for families and groups. Its Lundy's Lane location provides access to shopping, restaurants and the main Falls attractions.",
        website: "https://www.cairncroft.com/",
        address: "6400 Lundy's Lane, Niagara Falls, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=6400+Lundys+Lane+Niagara+Falls+Ontario",
        startingPrice: "$150 CAD",
        nearbyAttractions: ["Niagara Falls", "Niagara Falls History Museum", "Skylon Tower"],
        nearbyAmusement: ["Clifton Hill", "Niagara Go-Karts", "Fallsview Casino Resort"],
        nearbyFeatures: ["Tropical indoor courtyard", "Indoor pool and hot tubs", "Indoor golf lounge"]
    },

    {
        name: "Old Stone Inn Boutique Hotel",
        image: "OldStoneInn.webp",
        description: "A boutique hotel distinguished by its historic stone architecture, traditional interiors and intimate atmosphere. Its design offers a contrast to the modern high-rise Fallsview properties, appealing to guests who prefer a more character-filled stay. Located close to Fallsview Boulevard, the hotel provides convenient access to Niagara Falls, the Skylon Tower and the area's dining and entertainment district.",
        website: "https://www.oldstoneinnhotel.com/",
        address: "6080 Fallsview Boulevard, Niagara Falls, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=6080+Fallsview+Boulevard+Niagara+Falls+Ontario",
        startingPrice: "$160 CAD",
        nearbyAttractions: ["Niagara Falls", "Skylon Tower", "Journey Behind the Falls"],
        nearbyAmusement: ["Fallsview Casino Resort", "Clifton Hill", "Niagara Falls IMAX Theatre"],
        nearbyFeatures: ["Historic stone architecture", "Boutique-style interiors", "Intimate accommodation"]
    },

    {
        name: "The Oakes Hotel Overlooking the Falls",
        image: "OakesHotel.webp",
        description: "A hotel in the Fallsview district with selected rooms overlooking the Canadian Horseshoe Falls. Its location beside the Fallsview Casino Resort and near the Falls Incline Railway makes it especially convenient for visitors exploring the upper Fallsview area. Guests can enjoy indoor leisure facilities and easy access to the Niagara Parkway and the main waterfall viewing areas.",
        website: "https://www.oakeshotel.com/",
        address: "6546 Fallsview Boulevard, Niagara Falls, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=6546+Fallsview+Boulevard+Niagara+Falls+Ontario",
        startingPrice: "$150 CAD",
        nearbyAttractions: ["Niagara Falls", "Journey Behind the Falls", "Table Rock Centre"],
        nearbyAmusement: ["Fallsview Casino Resort", "Clifton Hill", "Niagara Falls Convention Centre"],
        nearbyFeatures: ["Selected Horseshoe Falls views", "Indoor swimming pool", "Falls Incline Railway access"]
    },

    {
        name: "Skyline Hotel & Waterpark",
        image: "SkylineHotelWaterpark.webp",
        description: "A family-friendly hotel within the Falls Avenue entertainment district, offering accommodation close to Clifton Hill and the waterfalls. Its major attraction is its direct connection to Fallsview Indoor Waterpark, where guests can enjoy waterslides, splash zones and family swimming areas. The location is particularly convenient for visitors planning a holiday centred around Niagara Falls entertainment and attractions.",
        website: "https://www.fallsavenueresort.com/",
        address: "4800 Bender Street, Niagara Falls, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=4800+Bender+Street+Niagara+Falls+Ontario",
        startingPrice: "$150 CAD",
        nearbyAttractions: ["Niagara Falls", "Niagara Parks Butterfly Conservatory", "White Water Walk"],
        nearbyAmusement: ["Fallsview Indoor Waterpark", "Clifton Hill", "Casino Niagara"],
        nearbyFeatures: ["Indoor waterpark access", "Family-oriented accommodation", "Falls Avenue entertainment connections"]
    },

    {
        name: "Courtyard by Marriott Niagara Falls",
        image: "CourtyardMarriottNiagara.webp",
        description: "A centrally located hotel near Clifton Hill, offering contemporary accommodation and indoor and seasonal outdoor swimming facilities. Its position makes it convenient for visitors who want to explore Niagara Falls on foot, with the tourist district, restaurants and entertainment attractions close by. The Keg Steakhouse + Bar is located within the property, adding a recognizable dining option to the stay.",
        website: "https://www.marriott.com/en-us/hotels/iagcy-courtyard-niagara-falls/overview/",
        address: "5950 Victoria Avenue, Niagara Falls, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=5950+Victoria+Avenue+Niagara+Falls+Ontario",
        startingPrice: "$160 CAD",
        nearbyAttractions: ["Niagara Falls", "Niagara SkyWheel", "Ripley's Believe It or Not!"],
        nearbyAmusement: ["Clifton Hill", "Casino Niagara", "Fallsview Casino Resort"],
        nearbyFeatures: ["Indoor swimming pool", "Seasonal outdoor pool", "The Keg restaurant"]
    },

    {
        name: "Country Inn & Suites by Radisson, Niagara Falls",
        image: "CountryInnSuitesNiagara.webp",
        description: "A comfortable hotel near Clifton Hill that offers a quieter accommodation option while keeping the main Niagara Falls attractions within walking distance. Its indoor swimming pool and family-oriented room options make it useful for visitors travelling with children. The property is particularly convenient for exploring the Falls, Casino Niagara and the surrounding tourist district without needing to drive between every attraction.",
        website: "https://www.radissonhotelsamericas.com/en-us/hotels/country-inn-niagara-falls-on",
        address: "5525 Victoria Avenue, Niagara Falls, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=5525+Victoria+Avenue+Niagara+Falls+Ontario",
        startingPrice: "$130 CAD",
        nearbyAttractions: ["Niagara Falls", "Niagara SkyWheel", "Niagara Parks Floral Showhouse"],
        nearbyAmusement: ["Clifton Hill", "Casino Niagara", "Fallsview Indoor Waterpark"],
        nearbyFeatures: ["Indoor swimming pool", "Family accommodation", "Walkable tourist-district location"]
    },

    {
        name: "Hyatt Regency Niagara Falls Fallsview",
        image: "HyattRegencyNiagaraFalls.webp",
        description: "A high-rise hotel in the Fallsview entertainment district, offering modern accommodation with selected rooms and suites overlooking Niagara Falls. Its prominent location puts guests close to Fallsview Casino Resort, the Niagara Falls Convention Centre and the Incline Railway. The property offers an upscale city-resort atmosphere, making it a convenient choice for visitors who want entertainment, dining and waterfall views close together.",
        website: "https://www.hyatt.com/",
        address: "6700 Fallsview Boulevard, Niagara Falls, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=6700+Fallsview+Boulevard+Niagara+Falls+Ontario",
        startingPrice: "$210 CAD",
        nearbyAttractions: ["Niagara Falls", "Skylon Tower", "Journey Behind the Falls"],
        nearbyAmusement: ["Fallsview Casino Resort", "Clifton Hill", "Niagara Falls Convention Centre"],
        nearbyFeatures: ["High-rise accommodation", "Selected Fallsview rooms", "Central Fallsview location"]
    },

    { place: "Niagara-on-the-Lake" },

    {
        name: "Pillar and Post Inn & Spa",
        image: "PillarAndPost.webp",
        description: "A historic country-style resort surrounded by gardens in Niagara-on-the-Lake. Its signature 100 Fountain Spa features indoor and outdoor relaxation pools, hot tubs and spa treatments, creating a destination for guests who want to unwind rather than simply sleep between sightseeing trips. The property also offers distinctive dining experiences and easy access to Old Town, local wineries and the Shaw Festival.",
        website: "https://www.vintage-hotels.com/pillar-and-post/",
        address: "48 John Street West, Niagara-on-the-Lake, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=48+John+Street+West+Niagara+on+the+Lake+Ontario",
        startingPrice: "$260 CAD",
        nearbyAttractions: ["Fort George National Historic Site", "Shaw Festival Theatre", "Niagara-on-the-Lake Heritage District"],
        nearbyAmusement: ["Peller Estates Winery", "Jackson-Triggs Winery", "Konzelmann Estate Winery"],
        nearbyFeatures: ["100 Fountain Spa", "Indoor and outdoor relaxation pools", "Historic country-inn architecture"]
    },

    {
        name: "Queen's Landing",
        image: "QueensLanding.webp",
        description: "An elegant Georgian-style waterfront hotel overlooking Niagara-on-the-Lake Harbour. Its grand architecture, spacious rooms and refined interiors create a classic luxury atmosphere. Guests can enjoy Tiara Restaurant, which overlooks the waterfront, along with indoor swimming, a sauna and relaxation facilities. Its position near the harbour and historic Old Town makes it particularly appealing for romantic weekends and theatre visits.",
        website: "https://www.vintage-hotels.com/queens-landing/",
        address: "155 Byron Street, Niagara-on-the-Lake, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=155+Byron+Street+Niagara+on+the+Lake+Ontario",
        startingPrice: "$250 CAD",
        nearbyAttractions: ["Niagara-on-the-Lake Harbour", "Fort George National Historic Site", "Shaw Festival Theatre"],
        nearbyAmusement: ["Queen Street shopping district", "Niagara wine tours", "Niagara-on-the-Lake Golf Club"],
        nearbyFeatures: ["Georgian-style architecture", "Waterfront restaurant views", "Indoor pool and sauna"]
    },

    {
        name: "Prince of Wales Hotel",
        image: "PrinceOfWalesHotel.webp",
        description: "A landmark Victorian-style hotel in the centre of Niagara-on-the-Lake's Old Town. Its individually decorated rooms, antique-inspired furnishings and elaborate interiors create an atmosphere reminiscent of a traditional European hotel. Guests can enjoy the Secret Garden Spa, Noble Restaurant and the famous Drawing Room afternoon tea experience. Queen Street's boutiques, restaurants and theatres are just steps away.",
        website: "https://www.vintage-hotels.com/prince-of-wales/",
        address: "6 Picton Street, Niagara-on-the-Lake, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=6+Picton+Street+Niagara+on+the+Lake+Ontario",
        startingPrice: "$250 CAD",
        nearbyAttractions: ["Shaw Festival Theatre", "Niagara-on-the-Lake Heritage District", "Fort George National Historic Site"],
        nearbyAmusement: ["Queen Street boutiques", "Niagara wine tours", "Niagara-on-the-Lake Golf Club"],
        nearbyFeatures: ["Victorian-inspired guest rooms", "Secret Garden Spa", "Traditional afternoon tea"]
    },

    {
        name: "Harbour House Hotel",
        image: "HarbourHouseHotel.webp",
        description: "A boutique waterfront hotel with a relaxed coastal atmosphere near Niagara-on-the-Lake's historic harbour. Its intimate accommodation, bright interiors and selected rooms with harbour views make it particularly appealing for couples. Guests can walk along the waterfront or explore Old Town's independent shops, restaurants and theatres. It offers a quieter alternative to the larger country-style resorts.",
        website: "https://www.niagarasfinest.com/harbour-house/",
        address: "85 Melville Street, Niagara-on-the-Lake, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=85+Melville+Street+Niagara+on+the+Lake+Ontario",
        startingPrice: "$230 CAD",
        nearbyAttractions: ["Niagara-on-the-Lake Harbour", "Fort George National Historic Site", "Queen's Royal Park"],
        nearbyAmusement: ["Shaw Festival Theatre", "Queen Street shopping district", "Niagara wine tours"],
        nearbyFeatures: ["Boutique accommodation", "Selected harbour-view rooms", "Coastal-inspired interiors"]
    },

    {
        name: "Oban Inn",
        image: "ObanInn.webp",
        description: "A heritage-designated boutique inn overlooking the Niagara-on-the-Lake Golf Club and located across from Lake Ontario. Its historic character, garden surroundings and intimate atmosphere make it a distinctive choice for couples and golf enthusiasts. The property features an on-site restaurant and spa facilities, while its location provides easy access to Old Town, the waterfront and nearby wineries.",
        website: "https://www.obaninn.com/",
        address: "160 Front Street, Niagara-on-the-Lake, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=160+Front+Street+Niagara+on+the+Lake+Ontario",
        startingPrice: "$200 CAD",
        nearbyAttractions: ["Niagara-on-the-Lake Golf Club", "Queen's Royal Park", "Niagara-on-the-Lake Harbour"],
        nearbyAmusement: ["Shaw Festival Theatre", "Queen Street shopping district", "Niagara wine tours"],
        nearbyFeatures: ["Heritage-designated building", "Garden and fireside dining areas", "Boutique spa experience"]
    },

    {
        name: "Riverbend Inn & Vineyard",
        image: "RiverbendInn.webp",
        description: "A country-style inn set inside a historic Georgian mansion surrounded by vineyards and landscaped gardens. Its location along the Niagara River Parkway provides a scenic setting for guests wanting to experience Niagara wine country. The property features Oaklands Restaurant, with seasonal cuisine and Niagara wine pairings, while its vineyard surroundings create a peaceful retreat for couples and wine enthusiasts.",
        website: "https://www.riverbendinn.ca/",
        address: "16104 Niagara River Parkway, Niagara-on-the-Lake, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=16104+Niagara+River+Parkway+Ontario",
        startingPrice: "$230 CAD",
        nearbyAttractions: ["Niagara River Parkway", "Fort George National Historic Site", "Queen's Royal Park"],
        nearbyAmusement: ["Peller Estates Winery", "Ravine Vineyard Estate Winery", "Jackson-Triggs Winery"],
        nearbyFeatures: ["Historic mansion accommodation", "Surrounding vineyard landscape", "Oaklands Restaurant"]
    },

    {
        name: "124 on Queen Hotel & Spa",
        image: "124OnQueen.webp",
        description: "A contemporary boutique hotel situated directly on Niagara-on-the-Lake's historic Queen Street. Its modern guest rooms and spacious suites provide an upscale alternative to the area's traditional Victorian inns. The property features a full-service spa, rooftop experiences and on-site dining. Its central location makes it especially convenient for guests who want to explore the town's boutiques, restaurants and theatre district on foot.",
        website: "https://www.124queen.com/",
        address: "124 Queen Street, Niagara-on-the-Lake, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=124+Queen+Street+Niagara+on+the+Lake+Ontario",
        startingPrice: "$230 CAD",
        nearbyAttractions: ["Shaw Festival Theatre", "Niagara-on-the-Lake Heritage District", "Fort George National Historic Site"],
        nearbyAmusement: ["Queen Street boutiques", "Niagara wine tours", "Niagara-on-the-Lake Golf Club"],
        nearbyFeatures: ["Contemporary luxury suites", "Full-service spa", "Rooftop experiences"]
    },

    {
        name: "White Oaks Resort & Spa",
        image: "WhiteOaksResort.webp",
        description: "An upscale resort combining luxury accommodation with an extensive wellness and sports complex. Its full-service spa, indoor swimming pool, tennis and squash facilities make it particularly attractive to active travellers and guests seeking a complete resort experience. The property is also well positioned for exploring Niagara's wineries, outlet shopping and the historic Old Town.",
        website: "https://www.whiteoaksresort.com/",
        address: "253 Taylor Road, Niagara-on-the-Lake, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=253+Taylor+Road+Niagara+on+the+Lake+Ontario",
        startingPrice: "$220 CAD",
        nearbyAttractions: ["Outlet Collection at Niagara", "Niagara-on-the-Lake Heritage District", "Niagara College Teaching Winery"],
        nearbyAmusement: ["Peller Estates Winery", "Trius Winery", "Jackson-Triggs Winery"],
        nearbyFeatures: ["Full-service spa", "Indoor pool and fitness complex", "Tennis and squash facilities"]
    },

    {
        name: "Holiday Inn Express Niagara-on-the-Lake",
        image: "HolidayInnExpressNiagaraOnTheLake.webp",
        description: "A modern hotel located near the QEW and the Outlet Collection at Niagara. Its indoor pool, contemporary accommodation and convenient highway access make it a practical base for visitors exploring both Niagara Falls and Niagara-on-the-Lake. The location is especially useful for shoppers, families and travellers who want to visit several wineries and attractions without staying directly in the busy Old Town district.",
        website: "https://www.ihg.com/holidayinnexpress/hotels/us/en/niagara-on-the-lake",
        address: "524 York Road, Niagara-on-the-Lake, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=524+York+Road+Niagara+on+the+Lake+Ontario",
        startingPrice: "$140 CAD",
        nearbyAttractions: ["Outlet Collection at Niagara", "Niagara College Teaching Winery", "Niagara-on-the-Lake Heritage District"],
        nearbyAmusement: ["Peller Estates Winery", "Trius Winery", "Niagara Falls attractions"],
        nearbyFeatures: ["Indoor swimming pool", "Modern guest rooms", "Convenient highway access"]
    },

    {
        name: "Staybridge Suites Niagara-on-the-Lake",
        image: "StaybridgeSuitesNiagara.webp",
        description: "An extended-stay hotel designed around spacious suites with kitchen facilities and separate living areas. Its accommodation is particularly useful for families, longer visits and travellers who prefer a residential-style stay. Guests can enjoy the indoor pool and fitness facilities, while the location provides convenient access to the Outlet Collection, Niagara wineries and Niagara Falls.",
        website: "https://www.ihg.com/staybridge/hotels/us/en/niagara-on-the-lake",
        address: "524 York Road, Niagara-on-the-Lake, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=524+York+Road+Niagara+on+the+Lake+Ontario",
        startingPrice: "$160 CAD",
        nearbyAttractions: ["Outlet Collection at Niagara", "Niagara College Teaching Winery", "Niagara-on-the-Lake Heritage District"],
        nearbyAmusement: ["Peller Estates Winery", "Trius Winery", "Niagara Falls attractions"],
        nearbyFeatures: ["Kitchen-equipped suites", "Separate living areas", "Indoor swimming pool"]
    },

    {
        name: "Hilton Garden Inn Niagara-on-the-Lake",
        image: "HiltonGardenInnNiagara.webp",
        description: "A contemporary full-service hotel near the Outlet Collection at Niagara and the region's wine-country attractions. Its indoor pool, modern accommodation and convenient location make it a practical choice for families and visitors exploring multiple Niagara communities. Guests can easily reach Niagara Falls, Old Town Niagara-on-the-Lake and nearby wineries by car.",
        website: "https://www.hilton.com/en/hotels/ycmyogi-hilton-garden-inn-niagara-on-the-lake/",
        address: "500 York Road, Niagara-on-the-Lake, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=500+York+Road+Niagara+on+the+Lake+Ontario",
        startingPrice: "$160 CAD",
        nearbyAttractions: ["Outlet Collection at Niagara", "Niagara College Teaching Winery", "Niagara-on-the-Lake Heritage District"],
        nearbyAmusement: ["Peller Estates Winery", "Jackson-Triggs Winery", "Niagara Falls attractions"],
        nearbyFeatures: ["Indoor swimming pool", "Modern full-service accommodation", "Convenient shopping access"]
    },

    {
        name: "The Scotsman Hotel",
        image: "ScotsmanHotel.webp",
        description: "A boutique hotel in Niagara-on-the-Lake's historic Old Town, offering a more intimate accommodation experience close to the area's shops, restaurants and theatres. Its smaller scale makes it an appealing option for couples and visitors who prefer a quieter stay with easy walking access to the town's historic attractions. It is particularly well placed for exploring Niagara's wine-country experiences.",
        website: "https://www.thescotsmanhotel.com/",
        address: "95 Johnson Street, Niagara-on-the-Lake, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=95+Johnson+Street+Niagara+on+the+Lake+Ontario",
        startingPrice: "$220 CAD",
        nearbyAttractions: ["Shaw Festival Theatre", "Niagara-on-the-Lake Heritage District", "Fort George National Historic Site"],
        nearbyAmusement: ["Queen Street boutiques", "Niagara wine tours", "Niagara-on-the-Lake Golf Club"],
        nearbyFeatures: ["Boutique accommodation", "Historic Old Town location", "Intimate guest experience"]
    },
    { place: "St. Catharines" },

    {
        name: "Hampton Inn by Hilton St. Catharines-Niagara",
        image: "HamptonInnStCatharines.webp",
        description: "A modern hotel in the north end of St. Catharines, conveniently positioned between Lake Ontario and the Niagara wine region. Its indoor swimming pool and contemporary guest rooms make it a comfortable choice for families and road-trip visitors. The location also provides convenient access to Port Dalhousie, Lakeside Park and the city's waterfront, with Niagara Falls and Niagara-on-the-Lake within driving distance.",
        website: "https://www.hilton.com/en/hotels/ycmyhhx-hampton-st-catharines-niagara/",
        address: "89 Meadowvale Drive, St. Catharines, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=89+Meadowvale+Drive+St+Catharines+Ontario",
        startingPrice: "$145 CAD",
        nearbyAttractions: ["Port Dalhousie", "Lakeside Park", "Montebello Park"],
        nearbyAmusement: ["Sky Zone Trampoline Park", "Outlet Collection at Niagara", "Niagara wine tours"],
        nearbyFeatures: ["Indoor swimming pool", "Modern guest rooms", "North-end location near Lake Ontario"]
    },

    {
        name: "Holiday Inn & Suites St. Catharines Conference Centre",
        image: "HolidayInnStCatharines.webp",
        description: "A full-service hotel known for combining comfortable accommodation with an unusually extensive entertainment offering. Its Parkway Social complex features bowling lanes, arcade games and laser tag, while the property also has a rooftop patio and indoor swimming pool. It is particularly suitable for families and groups who want entertainment available without travelling to Niagara Falls.",
        website: "https://www.ihg.com/holidayinn/hotels/us/en/st-catharines",
        address: "327 Ontario Street, St. Catharines, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=327+Ontario+Street+St+Catharines+Ontario",
        startingPrice: "$150 CAD",
        nearbyAttractions: ["Meridian Centre", "Montebello Park", "Port Dalhousie"],
        nearbyAmusement: ["Parkway Social", "Landmark Cinemas", "Sky Zone Trampoline Park"],
        nearbyFeatures: ["30-lane bowling complex", "Laser tag and arcade", "Lounge 6 rooftop patio"]
    },

    {
        name: "Best Western St. Catharines Hotel & Conference Centre",
        image: "BestWesternStCatharines.webp",
        description: "A full-service hotel offering a relaxed indoor leisure environment with a swimming pool and hot tub. Its location near the QEW makes it a convenient starting point for exploring Niagara's wineries, Lake Ontario waterfront and nearby communities. The property offers a traditional hotel experience for families and travellers who want easy road access throughout the region.",
        website: "https://www.bestwestern.com/",
        address: "2 North Service Road, St. Catharines, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=2+North+Service+Road+St+Catharines+Ontario",
        startingPrice: "$130 CAD",
        nearbyAttractions: ["Port Dalhousie", "Lakeside Park", "Outlet Collection at Niagara"],
        nearbyAmusement: ["Parkway Social", "Landmark Cinemas", "Niagara wine tours"],
        nearbyFeatures: ["Indoor swimming pool", "Hot tub", "Convenient QEW access"]
    },

    {
        name: "Stone Mill Inn",
        image: "StoneMillInn.webp",
        description: "A distinctive boutique inn housed in a historic stone building, offering an intimate alternative to conventional chain hotels. Its architecture and traditional character give the property a unique identity, while its location provides convenient access to downtown St. Catharines, local restaurants and the surrounding wine region. It is particularly suited to couples and guests looking for a smaller property with personality.",
        website: "https://www.stonemillinn.ca/",
        address: "271 Merritt Street, St. Catharines, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=271+Merritt+Street+St+Catharines+Ontario",
        startingPrice: "$170 CAD",
        nearbyAttractions: ["Welland Canal", "Montebello Park", "Meridian Centre"],
        nearbyAmusement: ["Niagara wine tours", "Landmark Cinemas", "Parkway Social"],
        nearbyFeatures: ["Historic stone architecture", "Boutique accommodation", "Intimate atmosphere"]
    },

    {
        name: "Capri Inn",
        image: "CapriInn.webp",
        description: "A locally operated accommodation option on Ontario Street, offering straightforward rooms for travellers exploring St. Catharines and the wider Niagara region. Its convenient location provides access to downtown attractions, shopping and the QEW. It is a practical alternative for visitors who prefer a smaller independent property rather than a large resort or branded hotel.",
        website: "https://www.capriinn.ca/",
        address: "391 Ontario Street, St. Catharines, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=391+Ontario+Street+St+Catharines+Ontario",
        startingPrice: "$110 CAD",
        nearbyAttractions: ["Meridian Centre", "Montebello Park", "Welland Canal"],
        nearbyAmusement: ["Landmark Cinemas", "Parkway Social", "Niagara wine tours"],
        nearbyFeatures: ["Independent motel accommodation", "Convenient city location", "Road-trip friendly access"]
    },

    {
        name: "Comfort Inn St. Catharines",
        image: "ComfortInnStCatharines.webp",
        description: "A practical hotel option located near the QEW, offering convenient access to downtown St. Catharines and the surrounding Niagara communities. Its straightforward accommodation makes it suitable for visitors looking for a comfortable base while exploring local waterfront areas, wineries and attractions. Its location is particularly useful for road travellers moving between Niagara Falls, Grimsby and Niagara-on-the-Lake.",
        website: "https://www.choicehotels.com/ontario/st-catharines/comfort-inn-hotels",
        address: "2 Dunlop Drive, St. Catharines, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=2+Dunlop+Drive+St+Catharines+Ontario",
        startingPrice: "$120 CAD",
        nearbyAttractions: ["Montebello Park", "Meridian Centre", "Port Dalhousie"],
        nearbyAmusement: ["Parkway Social", "Landmark Cinemas", "Outlet Collection at Niagara"],
        nearbyFeatures: ["Convenient QEW location", "Practical road-trip accommodation", "Comfort-focused guest rooms"]
    },
    { place: "Thorold" },

    {
        name: "Four Points by Sheraton St. Catharines Niagara Suites",
        image: "FourPointsThorold.webp",
        description: "An all-suite hotel located near Brock University and the Niagara Escarpment. Its spacious accommodation offers additional living space, making it particularly useful for university visitors, families and longer stays. The property features an indoor pool and fitness facilities, while its location provides access to the Bruce Trail, local golf courses and the wider Niagara region.",
        website: "https://www.marriott.com/en-us/hotels/ykmfp-four-points-st-catharines-niagara-suites/overview/",
        address: "3530 Schmon Parkway, Thorold, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=3530+Schmon+Parkway+Thorold+Ontario",
        startingPrice: "$160 CAD",
        nearbyAttractions: ["Brock University", "Welland Canal", "DeCew Falls"],
        nearbyAmusement: ["Pen Centre", "Parkway Social", "Niagara wine tours"],
        nearbyFeatures: ["Suite-style accommodation", "Indoor swimming pool", "Fitness facilities"]
    },

    { place: "Welland" },

    {
        name: "Best Western Plus Rose City Suites",
        image: "RoseCitySuites.webp",
        description: "An all-suite hotel offering spacious accommodation with kitchen facilities and separate living areas. It is particularly useful for families, longer stays and travellers who prefer more room than a standard hotel bedroom provides. Its location in Welland gives guests convenient access to the Welland Canal, Merritt Island Park and the city's downtown attractions.",
        website: "https://www.bestwestern.com/",
        address: "300 Prince Charles Drive South, Welland, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=300+Prince+Charles+Drive+South+Welland+Ontario",
        startingPrice: "$140 CAD",
        nearbyAttractions: ["Welland Canal", "Merritt Island Park", "Welland International Flatwater Centre"],
        nearbyAmusement: ["Seaway Mall", "Welland Farmers' Market", "Showboat Festival Theatre"],
        nearbyFeatures: ["Kitchen-equipped suites", "Separate living areas", "Extended-stay accommodation"]
    },

    {
        name: "Holiday Inn Express & Suites Welland",
        image: "HolidayInnExpressWelland.webp",
        description: "A contemporary hotel providing a convenient base for exploring southern Niagara. Its indoor swimming pool and modern accommodation make it suitable for families and visitors travelling through the region. Guests can explore the Welland Canal, local waterfront parks and nearby Port Colborne, while Niagara Falls is accessible by car.",
        website: "https://www.ihg.com/holidayinnexpress/",
        address: "224 Power Drive, Welland, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=224+Power+Drive+Welland+Ontario",
        startingPrice: "$140 CAD",
        nearbyAttractions: ["Welland Canal", "Merritt Island Park", "Welland International Flatwater Centre"],
        nearbyAmusement: ["Seaway Mall", "Showboat Festival Theatre", "Niagara Falls attractions"],
        nearbyFeatures: ["Indoor swimming pool", "Modern accommodation", "Fitness facilities"]
    },

    {
        name: "Residence & Conference Centre - Welland",
        image: "ResidenceCentreWelland.webp",
        description: "An apartment-style accommodation property located on the Niagara College Welland campus. Its suite layouts provide more space than a traditional hotel room and are particularly useful for families, sports groups and visitors looking for affordable longer stays. The property offers a practical base for exploring the Welland Canal and the communities of southern Niagara.",
        website: "https://www.stayrcc.com/",
        address: "110 Niagara College Boulevard, Welland, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=110+Niagara+College+Boulevard+Welland+Ontario",
        startingPrice: "$100 CAD",
        nearbyAttractions: ["Welland Canal", "Welland International Flatwater Centre", "Merritt Island Park"],
        nearbyAmusement: ["Seaway Mall", "Showboat Festival Theatre", "Niagara College Teaching Winery"],
        nearbyFeatures: ["Apartment-style accommodation", "Multi-bedroom layouts", "Budget-friendly extended stays"]
    },

    { place: "Fort Erie" },

    {
        name: "Hotel Philco",
        image: "HotelPhilco.webp",
        description: "A boutique accommodation property in the Crystal Beach community, offering visitors a distinctive place to stay close to Lake Erie's sandy shoreline. Its location makes it particularly appealing during the summer beach season, when guests can explore Crystal Beach, local restaurants and the waterfront. It offers a smaller-scale alternative to the larger hotels in Niagara Falls.",
        website: "https://hotelphilco.com/",
        address: "3930 Erie Road, Crystal Beach, Fort Erie, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=3930+Erie+Road+Crystal+Beach+Ontario",
        startingPrice: "$180 CAD",
        nearbyAttractions: ["Crystal Beach", "Bay Beach", "Fort Erie Race Track"],
        nearbyAmusement: ["Crystal Beach waterfront", "Ridgeway shops", "Niagara Parks attractions"],
        nearbyFeatures: ["Boutique accommodation", "Beach-community location", "Walkable local surroundings"]
    },

    {
        name: "Comfort Inn Fort Erie",
        image: "ComfortInnFortErie.webp",
        description: "A practical hotel near the Peace Bridge and the Canada–United States border, making it particularly convenient for cross-border travellers. Its location also provides access to Fort Erie's waterfront, historic sites and local attractions. It is a useful choice for visitors who want to explore southern Niagara or make a stop while travelling between Ontario and western New York.",
        website: "https://www.choicehotels.com/ontario/fort-erie/comfort-inn-hotels/cn004",
        address: "1 Hospitality Drive, Fort Erie, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=1+Hospitality+Drive+Fort+Erie+Ontario",
        startingPrice: "$130 CAD",
        nearbyAttractions: ["Peace Bridge", "Old Fort Erie", "Fort Erie Race Track"],
        nearbyAmusement: ["Crystal Beach", "Niagara Boulevard waterfront", "Ridgeway village"],
        nearbyFeatures: ["Cross-border travel location", "Road-trip accommodation", "Convenient highway access"]
    },

    {
        name: "Crystal Beach Motel",
        image: "CrystalBeachMotel.webp",
        description: "A small independent motel serving visitors to Crystal Beach and the Lake Erie shoreline. Its location is particularly convenient for summer visitors who want to spend their time swimming, relaxing on the beach and exploring the surrounding beach community. It offers a simple alternative to the larger resort hotels in the Niagara region.",
        website: "https://www.crystalbeachmotel.com/",
        address: "122 Ridgeway Road, Crystal Beach, Fort Erie, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=122+Ridgeway+Road+Crystal+Beach+Ontario",
        startingPrice: "$120 CAD",
        nearbyAttractions: ["Crystal Beach", "Bay Beach", "Ridgeway Battlefield Site"],
        nearbyAmusement: ["Crystal Beach waterfront", "Ridgeway village shops", "Fort Erie Race Track"],
        nearbyFeatures: ["Independent motel accommodation", "Beach-area location", "Summer vacation setting"]
    },

    {
        name: "Knights Inn Fort Erie",
        image: "KnightsInnFortErie.webp",
        description: "A budget-oriented roadside accommodation option in Fort Erie, conveniently positioned for travellers entering or leaving Canada through the Peace Bridge. Its location provides access to local restaurants, shopping and the town's historic waterfront attractions. It is particularly suited to visitors looking for a straightforward overnight stay rather than a full resort experience.",
        website: "https://www.redlion.com/knights-inn/on/fort-erie/knights-inn-fort-erie",
        address: "139 Garrison Road, Fort Erie, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=139+Garrison+Road+Fort+Erie+Ontario",
        startingPrice: "$100 CAD",
        nearbyAttractions: ["Old Fort Erie", "Peace Bridge", "Fort Erie Race Track"],
        nearbyAmusement: ["Crystal Beach", "Ridgeway village", "Niagara Boulevard waterfront"],
        nearbyFeatures: ["Budget accommodation", "Border-area location", "Convenient road access"]
    },

    { place: "Grimsby" },

    {
        name: "The Casablanca Hotel",
        image: "CasablancaHotel.webp",
        description: "A boutique-style lakeside hotel offering views of the Niagara Escarpment and convenient access to Lake Ontario. Its accommodation includes standard guest rooms and larger suites with separate living and dining areas. The property is particularly well positioned for visitors exploring Grimsby's waterfront, local wineries and the western Niagara countryside. Its combination of lake scenery and proximity to the QEW makes it a convenient regional getaway.",
        website: "https://www.casablancahotel.ca/",
        address: "4 Windward Drive, Grimsby, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=4+Windward+Drive+Grimsby+Ontario",
        startingPrice: "$160 CAD",
        nearbyAttractions: ["Grimsby Beach", "Grimsby Museum", "Nelles Manor Museum"],
        nearbyAmusement: ["Fifty Point Conservation Area", "Grimsby Farmers' Market", "Niagara Benchlands wineries"],
        nearbyFeatures: ["Lake Ontario surroundings", "Escarpment views", "Indoor swimming pool"]
    },

    { place: "Lincoln" },

    {
        name: "Inn on the Twenty",
        image: "InnOnTheTwenty.webp",
        description: "A luxury country inn in the heart of Jordan Village, offering an intimate wine-country experience. Its accommodation includes distinctive suites, while the on-site spa and restaurant make the property a destination in its own right. Guests can explore nearby vineyards, wineries and the scenic Twenty Valley, making it particularly appealing to couples planning a food-and-wine getaway.",
        website: "https://www.innonthetwenty.com/",
        address: "3845 Main Street, Jordan, Lincoln, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=3845+Main+Street+Jordan+Ontario",
        startingPrice: "$230 CAD",
        nearbyAttractions: ["Jordan Village", "Balls Falls Conservation Area", "Jordan Harbour"],
        nearbyAmusement: ["Cave Spring Vineyard", "Flat Rock Cellars", "The Good Earth Food and Wine Co."],
        nearbyFeatures: ["Luxury country-inn suites", "On-site spa", "Upscale dining"]
    },

    {
        name: "Jordan House Hotel",
        image: "JordanHouseHotel.webp",
        description: "A historic hotel in Jordan Village with a traditional tavern atmosphere and a strong connection to Niagara's wine-country culture. Its accommodation provides a convenient base for exploring the village, nearby vineyards and the Twenty Valley countryside. The property is especially appealing to visitors who want a historic inn experience combined with local food, wine and village entertainment.",
        website: "https://www.jordanhousehotel.com/",
        address: "3751 Main Street, Jordan, Lincoln, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=3751+Main+Street+Jordan+Ontario",
        startingPrice: "$150 CAD",
        nearbyAttractions: ["Jordan Village", "Jordan Harbour", "Balls Falls Conservation Area"],
        nearbyAmusement: ["Cave Spring Vineyard", "Flat Rock Cellars", "The Good Earth Food and Wine Co."],
        nearbyFeatures: ["Historic village hotel", "On-site tavern", "Wine-country setting"]
    },

    {
        name: "The Jordan Hotel",
        image: "JordanHotel.webp",
        description: "A lakeside hotel in the Jordan area offering a convenient base for exploring Niagara's western wine region. Its location provides access to Lake Ontario, local vineyards and the surrounding countryside. The property is particularly useful for visitors wanting to explore the Benchlands and Twenty Valley without staying in the busier Niagara Falls tourist district.",
        website: "https://www.ramada.com/",
        address: "2793 Beacon Boulevard, Jordan, Lincoln, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=2793+Beacon+Boulevard+Jordan+Ontario",
        startingPrice: "$130 CAD",
        nearbyAttractions: ["Jordan Harbour", "Jordan Village", "Fifty Point Conservation Area"],
        nearbyAmusement: ["Cave Spring Vineyard", "Flat Rock Cellars", "Niagara Benchlands wineries"],
        nearbyFeatures: ["Lake Ontario proximity", "Road-trip accommodation", "Wine-country access"]
    },

    { place: "Port Colborne" },

    {
        name: "Canalside Restaurant, Inn & Kitchen Store",
        image: "CanalsideInn.webp",
        description: "A distinctive waterfront inn overlooking the Welland Canal, where guests can watch ships passing through one of Canada's most important shipping routes. Its historic setting and character-filled accommodation make it an interesting alternative to conventional hotels. The on-site restaurant and kitchen store add to its identity, while the surrounding waterfront provides opportunities for walking, dining and exploring Port Colborne.",
        website: "https://www.canalsideinn.com/",
        address: "232 West Street, Port Colborne, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=232+West+Street+Port+Colborne+Ontario",
        startingPrice: "$160 CAD",
        nearbyAttractions: ["Welland Canal", "HH Knoll Lakeview Park", "Port Colborne Historical and Marine Museum"],
        nearbyAmusement: ["Showboat Festival Theatre", "Nickel Beach", "Port Colborne waterfront"],
        nearbyFeatures: ["Canal-view surroundings", "Historic inn character", "On-site restaurant"]
    },

    {
        name: "Good Night Inn Port Colborne",
        image: "GoodNightInn.webp",
        description: "An independent motel offering straightforward accommodation in Port Colborne, suitable for visitors exploring the southern Niagara shoreline. Its location provides convenient access to the Welland Canal, local waterfront parks and nearby golf courses. It is a practical option for travellers seeking a simpler overnight stay while visiting the area.",
        website: "https://www.goodnightinn.ca/",
        address: "664 Main Street West, Port Colborne, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=Good+Night+Inn+Port+Colborne+Ontario",
        startingPrice: "$110 CAD",
        nearbyAttractions: ["Welland Canal", "HH Knoll Lakeview Park", "Port Colborne Historical and Marine Museum"],
        nearbyAmusement: ["Nickel Beach", "Showboat Festival Theatre", "Emerald Pines Golf Club"],
        nearbyFeatures: ["Independent motel accommodation", "Microwave and mini-fridge options", "Road-trip friendly location"]
    },

    {
        name: "Port Motel",
        image: "PortMotel.webp",
        description: "A simple motel offering an affordable accommodation option near the northern shores of Lake Erie. Its seasonal outdoor pool provides an additional leisure option during warmer months, while its location gives visitors access to Port Colborne's waterfront, canal attractions and local beaches. It is suited to travellers who want a straightforward place to stay while exploring southern Niagara.",
        website: "https://www.portmotel.ca/",
        address: "10134 Highway 3, Port Colborne, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=Port+Motel+Port+Colborne+Ontario",
        startingPrice: "$100 CAD",
        nearbyAttractions: ["Welland Canal", "HH Knoll Lakeview Park", "Port Colborne Historical and Marine Museum"],
        nearbyAmusement: ["Nickel Beach", "Showboat Festival Theatre", "Emerald Pines Golf Club"],
        nearbyFeatures: ["Seasonal outdoor pool", "Independent motel setting", "Budget accommodation"]
    },

    {
        name: "The Bootlegger Barrel House",
        image: "BootleggerBarrelHouse.webp",
        description: "A distinctive accommodation property at Whisky Run Golf Club, offering a different experience from traditional hotels. Its barrel-house-inspired setting and proximity to the golf course make it particularly appealing to visitors looking for a countryside getaway. Guests can explore nearby beaches, Port Colborne's waterfront and the southern Niagara countryside.",
        website: "https://www.whiskyrungolfclub.com/",
        address: "631 Lorraine Road, Port Colborne, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=631+Lorraine+Road+Port+Colborne+Ontario",
        startingPrice: "$180 CAD",
        nearbyAttractions: ["Nickel Beach", "Welland Canal", "HH Knoll Lakeview Park"],
        nearbyAmusement: ["Whisky Run Golf Club", "Showboat Festival Theatre", "Port Colborne waterfront"],
        nearbyFeatures: ["Distinctive barrel-house accommodation", "Golf-course setting", "Countryside getaway atmosphere"]
    },

    { place: "Pelham" },

    {
        name: "The Fonthill Inn",
        image: "FonthillInn.webp",
        description: "A small accommodation property in the community of Fonthill, offering visitors a convenient base for exploring Pelham and the surrounding Niagara countryside. Its location provides access to local restaurants, shopping and nearby conservation areas. It is a suitable option for travellers looking for a quieter stay away from the major Fallsview tourist district.",
        website: "https://thefonthillinn.com/",
        address: "Fonthill, Pelham, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=The+Fonthill+Inn+Ontario",
        startingPrice: "$130 CAD",
        nearbyAttractions: ["Short Hills Provincial Park", "Chippawa Park", "Welland Canal"],
        nearbyAmusement: ["Meridian Community Centre", "Pelham Farmers' Market", "Niagara wine-country tours"],
        nearbyFeatures: ["Small-scale accommodation", "Quiet community setting", "Countryside access"]
    },

    {
        name: "Hipwell's Motel",
        image: "HipwellsMotel.webp",
        description: "An independent motel in Fonthill providing straightforward accommodation for visitors to Pelham and southern Niagara. Its location is convenient for guests visiting local parks, community events and the surrounding countryside. It is particularly suited to road travellers who prefer a simple and locally operated accommodation option.",
        website: "https://hipwellsmotel.tripod.com/",
        address: "Fonthill, Pelham, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=Hipwells+Motel+Fonthill+Ontario",
        startingPrice: "$100 CAD",
        nearbyAttractions: ["Short Hills Provincial Park", "Chippawa Park", "Welland Canal"],
        nearbyAmusement: ["Meridian Community Centre", "Pelham Farmers' Market", "Niagara wine-country tours"],
        nearbyFeatures: ["Independent motel accommodation", "Budget-oriented stay", "Convenient local access"]
    },

    {
        name: "Bissell's Hideaway Resort",
        image: "BissellsHideaway.webp",
        description: "A family-oriented summer resort in Ridgeville, offering a vacation experience built around outdoor recreation and on-site entertainment. Its swimming facilities include a large pool with separate areas for different swimming abilities, while the property also offers camping and family accommodation options. It is especially appealing to families who want an outdoor holiday surrounded by the Niagara countryside.",
        website: "https://www.bissellshideaway.com/",
        address: "205 Metler Road, Ridgeville, Pelham, ON",
        addressLink: "https://www.google.com/maps/search/?api=1&query=205+Metler+Road+Ridgeville+Ontario",
        startingPrice: "$160 CAD",
        nearbyAttractions: ["Short Hills Provincial Park", "Chippawa Park", "Welland Canal"],
        nearbyAmusement: ["Bissell's Hideaway swimming facilities", "Meridian Community Centre", "Niagara wine-country tours"],
        nearbyFeatures: ["Large outdoor swimming pool", "Family-oriented resort", "Camping and vacation accommodation"]
    },
];
