import type { City } from "./types";

const UNESCO = { label: "UNESCO Creative Cities Network", url: "https://www.unesco.org/en/creative-cities" };
const NOTE = "Recurring event; dates change yearly — not verified for upcoming dates.";

// Seed set: 7 of the network's Cities of Gastronomy. Not complete — add more via the same shape.
export const cities: City[] = [
  {
    id: "popayan", name: "Popayán", country: "Colombia", region: "Latin America", designated: 2005, lat: 2.44, lon: -76.61,
    dailyBudgetUsd: { low: 40, mid: 85, high: 180 },
    food: { summary: "The network's first City of Gastronomy, with Andean, Indigenous and Spanish colonial influences.", staples: ["Maize", "Potato", "Peanut"], dishes: ["Empanadas de pipián", "Tamales de pipián", "Salpicón payanés"], culture: "Pipián (potato–peanut) preparations and maize dishes are tied to family and religious calendars; Holy Week processions are a major civic tradition.", foodIds: ["maize-nixtamal"] },
    foodLocations: [{ name: "Historic centre street vendors", kind: "Street food", note: "Empanadas and salpicón — check current vendors locally." }, { name: "Mercado de la Esmeralda", kind: "Market", note: "Central market; verify hours locally." }],
    events: [{ name: "Congreso Gastronómico de Popayán", season: "Usually September", note: NOTE, verified: false, source: "https://www.google.com/search?q=Congreso+Gastron%C3%B3mico+de+Popay%C3%A1n" }],
    activities: [{ name: "Walk the 'White City' colonial centre", kind: "Culture / walking", note: "Self-guided." }, { name: "Day trip toward Puracé National Natural Park", kind: "Hiking / volcano", note: "Check park access and guide requirements." }],
    sources: [UNESCO], lastVerified: "2026-12-01",
  },
  {
    id: "chengdu", name: "Chengdu", country: "China", region: "East Asia", designated: 2010, lat: 30.57, lon: 104.07,
    dailyBudgetUsd: { low: 35, mid: 80, high: 200 },
    food: { summary: "Capital of Sichuan cuisine, known for málà (numbing–spicy) flavour from Sichuan pepper and chilli.", staples: ["Rice", "Wheat noodles", "Fermented broad-bean paste (doubanjiang)"], dishes: ["Mapo tofu", "Hot pot", "Dan dan noodles", "Pao cai"], culture: "Teahouse culture and shared hot pot meals; fermentation (doubanjiang, pao cai) is central to the pantry.", foodIds: ["rice", "fermented-veg", "garlic", "leafy-greens"] },
    foodLocations: [{ name: "Jinli / Kuanzhai Alley food streets", kind: "Street food", note: "Tourist-heavy; verify vendors." }, { name: "People's Park teahouse", kind: "Teahouse", note: "Traditional tea culture." }],
    events: [{ name: "Chengdu International Food and Tourism Festival", season: "Historically autumn", note: NOTE, verified: false, source: "https://www.google.com/search?q=Chengdu+International+Food+and+Tourism+Festival" }],
    activities: [{ name: "Giant Panda Breeding Research Base", kind: "Wildlife", note: "Book ahead; early morning." }, { name: "Mount Qingcheng hike", kind: "Hiking", note: "Day trip; Taoist heritage site." }],
    sources: [UNESCO], lastVerified: "2026-12-01",
  },
  {
    id: "tsuruoka", name: "Tsuruoka", country: "Japan", region: "East Asia", designated: 2014, lat: 38.73, lon: 139.83,
    dailyBudgetUsd: { low: 70, mid: 140, high: 300 },
    food: { summary: "Shōnai plain rice country with heirloom vegetables and shōjin ryōri (Buddhist vegetarian cuisine) from the Dewa Sanzan mountains.", staples: ["Rice", "Heirloom vegetables", "Sea fish"], dishes: ["Shōjin ryōri", "Dadacha-mame (edamame)", "Kandara-jiru (cod soup)"], culture: "Seasonal heirloom crops preserved by farming families; mountain-ascetic vegetarian cuisine.", foodIds: ["rice", "fermented-veg", "oily-fish"] },
    foodLocations: [{ name: "Shukubo temple lodgings on Mt Haguro", kind: "Shōjin ryōri", note: "Reservation usually required." }],
    events: [{ name: "Kandara Festival (winter cod)", season: "Usually January–February", note: NOTE, verified: false, source: "https://www.google.com/search?q=Tsuruoka+kandara+festival" }],
    activities: [{ name: "Dewa Sanzan pilgrimage (Mt Haguro stone steps)", kind: "Hiking / pilgrimage", note: "~2,446 steps on Mt Haguro." }, { name: "Kamo Aquarium (jellyfish)", kind: "Museum", note: "" }],
    sources: [UNESCO], lastVerified: "2026-12-01",
  },
  {
    id: "parma", name: "Parma", country: "Italy", region: "Europe", designated: 2015, lat: 44.8, lon: 10.33,
    dailyBudgetUsd: { low: 80, mid: 160, high: 320 },
    food: { summary: "Food Valley of Emilia-Romagna: Parmigiano Reggiano and Prosciutto di Parma, both PDO products.", staples: ["Aged cheese", "Cured pork", "Wheat pasta", "Tomato"], dishes: ["Anolini in brodo", "Tortelli d'erbetta", "Prosciutto di Parma"], culture: "Consortium-governed PDO production, long ageing traditions and Sunday family meals.", foodIds: ["olive-oil", "tomato"] },
    foodLocations: [{ name: "Parmigiano Reggiano dairies (caseifici)", kind: "Producer visit", note: "Morning tours; book ahead." }, { name: "Musei del Cibo", kind: "Food museums", note: "Network of food museums in the province." }],
    events: [{ name: "Festival del Prosciutto di Parma", season: "Usually late August–September", note: NOTE, verified: false, source: "https://www.google.com/search?q=Festival+del+Prosciutto+di+Parma" }],
    activities: [{ name: "Cycle the Food Valley lowlands", kind: "Cycling", note: "Flat routes between villages." }, { name: "Teatro Regio & Duomo", kind: "Culture", note: "" }],
    sources: [UNESCO, { label: "Parmigiano Reggiano consortium", url: "https://www.parmigianoreggiano.com/" }], lastVerified: "2026-12-01",
  },
  {
    id: "gaziantep", name: "Gaziantep", country: "Türkiye", region: "West Asia", designated: 2015, lat: 37.07, lon: 37.38,
    dailyBudgetUsd: { low: 30, mid: 70, high: 150 },
    food: { summary: "Pistachio capital of Türkiye; baklava, kebabs and bulgur dishes at the Silk Road crossroads.", staples: ["Bulgur", "Pistachio", "Red pepper", "Lentils"], dishes: ["Antep baklava", "Yuvalama", "Beyran soup", "Lahmacun"], culture: "Long-standing artisan guilds (baklava, copper); breakfast beyran culture.", foodIds: ["lentils", "olive-oil", "garlic"] },
    foodLocations: [{ name: "Bakırcılar Çarşısı / old bazaars", kind: "Market", note: "Spice and copper bazaars." }, { name: "Emine Göğüş Culinary Museum", kind: "Museum", note: "" }],
    events: [{ name: "GastroANTEP Culture Route Festival", season: "Historically September", note: NOTE, verified: false, source: "https://www.google.com/search?q=GastroANTEP+festival" }],
    activities: [{ name: "Zeugma Mosaic Museum", kind: "Museum", note: "" }, { name: "Rumkale / Euphrates boat trip", kind: "Outdoors", note: "Check access after 2023 earthquake recovery." }],
    sources: [UNESCO], lastVerified: "2026-12-01",
  },
  {
    id: "hyderabad", name: "Hyderabad", country: "India", region: "South Asia", designated: 2019, lat: 17.39, lon: 78.49,
    dailyBudgetUsd: { low: 25, mid: 60, high: 160 },
    food: { summary: "Deccani cuisine blending Mughal, Persian, Telugu and Marathwada traditions.", staples: ["Rice", "Lentils", "Wheat", "Spices (turmeric, chilli, tamarind)"], dishes: ["Hyderabadi biryani", "Haleem", "Mirchi ka salan", "Khichdi"], culture: "Haleem is strongly linked to Ramadan; feasts and dum (sealed-pot) cooking are central.", foodIds: ["rice", "lentils", "turmeric", "leafy-greens"] },
    foodLocations: [{ name: "Charminar / Laad Bazaar area", kind: "Street food", note: "" }],
    events: [{ name: "Haleem season", season: "During Ramadan (lunar calendar)", note: NOTE, verified: false, source: "https://www.google.com/search?q=Hyderabad+haleem+Ramadan" }],
    activities: [{ name: "Golconda Fort", kind: "Heritage", note: "Evening sound-and-light show (check schedule)." }, { name: "Qutb Shahi tombs", kind: "Heritage", note: "" }],
    sources: [UNESCO], lastVerified: "2026-12-01",
  },
  {
    id: "merida", name: "Mérida", country: "Mexico", region: "Latin America", designated: 2019, lat: 20.97, lon: -89.62,
    dailyBudgetUsd: { low: 40, mid: 90, high: 200 },
    food: { summary: "Yucatecan Maya cuisine: achiote, sour orange, pib (earth-oven) cooking and nixtamalized maize.", staples: ["Nixtamalized maize", "Achiote", "Habanero", "Squash seed"], dishes: ["Cochinita pibil", "Sopa de lima", "Papadzules", "Mucbipollo"], culture: "Maya foodways persist in household and festival cooking; mucbipollo is prepared for Hanal Pixán.", foodIds: ["maize-nixtamal", "tomato"] },
    foodLocations: [{ name: "Mercado Lucas de Gálvez", kind: "Market", note: "" }],
    events: [{ name: "Hanal Pixán (Maya Day of the Dead)", season: "Late October – early November", note: NOTE, verified: false, source: "https://www.google.com/search?q=Hanal+Pixan+Merida" }],
    activities: [{ name: "Swim in cenotes (e.g., Cuzamá area)", kind: "Outdoors", note: "Use licensed operators." }, { name: "Uxmal archaeological site", kind: "Heritage", note: "Day trip." }],
    sources: [UNESCO], lastVerified: "2026-12-01",
  },
];

export const cityById = (id: string) => cities.find((c) => c.id === id);