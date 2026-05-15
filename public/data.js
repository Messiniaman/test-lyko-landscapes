/* ============================================================
   Lyko Landscapes — site data
   All Unsplash placeholders. Replace with real catalogue.
   ============================================================ */

const U = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

// --- HERO carousel (4 images, brief: cityscape / travel / street feel) ---
const HERO = [
  {
    id: "hero-1",
    src: U("1493514789931-586cb221d7a7", 2000), // foggy city
    title: "Six Blocks, Before Sunrise.",
    cap: "Kreuzberg, 2022–2024. Silver-gelatin scans and digital, printed at the same density.",
    series: "Black & White",
  },
  {
    id: "hero-2",
    src: U("1486325212027-8081e485255e", 2000), // moody architecture
    title: "Last Trains.",
    cap: "Terminal platforms across Europe. Ongoing since 2023.",
    series: "Cityscapes",
  },
  {
    id: "hero-3",
    src: U("1444723121867-7a241cacace9", 2000), // skyline
    title: "Cities, in the in-between hours.",
    cap: "A loose anthology of the moments between night and morning.",
    series: "Selected works",
  },
  {
    id: "hero-4",
    src: U("1502602898657-3e91760cbb34", 2000), // paris
    title: "Travel, slowly.",
    cap: "Eighteen months on the slow trains of central Europe.",
    series: "Travel",
  },
];

// --- GALLERIES ---
const PHOTO = (id, ratio, src, title, place, exif, year = 2024) =>
  ({ id, ratio, src, title, place, exif, year });

const COLOUR = [
  PHOTO("c01", "3/2", U("1502602898657-3e91760cbb34"), "Place de l'Étoile, blue hour", "Paris", "f/2.8 · 1/250s · ISO 800 · 35mm", 2023),
  PHOTO("c02", "2/3", U("1480714378408-67cf0d13bc1b"), "Chrysler, midtown rain", "New York", "f/1.8 · 1/60s · ISO 1600 · 50mm", 2022),
  PHOTO("c03", "3/2", U("1444723121867-7a241cacace9"), "Causeway Bay, after the storm", "Hong Kong", "f/4 · 1/200s · ISO 200 · 28mm", 2024),
  PHOTO("c04", "3/2", U("1493514789931-586cb221d7a7"), "Tegel, last departure", "Berlin", "f/2 · 1/125s · ISO 1600 · 35mm", 2023),
  PHOTO("c05", "2/3", U("1490806843957-31f4c9a91c65"), "Roppongi crossing", "Tokyo", "f/2.8 · 1/200s · ISO 400 · 50mm", 2024),
  PHOTO("c06", "3/2", U("1502920917128-1aa500764cbd"), "Brutalist morning", "London", "f/5.6 · 1/400s · ISO 100 · 24mm", 2023),
  PHOTO("c07", "3/2", U("1518509562904-e7ef99cddc85"), "Marylebone, 6:14am", "London", "f/2.8 · 1/100s · ISO 1600 · 35mm", 2024),
  PHOTO("c08", "2/3", U("1449034446853-66c86144b0ad"), "Holborn, southbound platform", "London", "f/2.8 · 1/60s · ISO 1600 · 35mm", 2023),
  PHOTO("c09", "3/2", U("1486325212027-8081e485255e"), "Two windows, one lit", "Antwerp", "f/2 · 1/80s · ISO 800 · 50mm", 2024),
];

const BW = [
  PHOTO("b01", "3/2", U("1469474968028-56623f02e42e"), "Mistborn, March", "Cotswolds", "f/5.6 · 1/250s · ISO 100 · 35mm", 2024),
  PHOTO("b02", "2/3", U("1518563259479-d003c05a6507"), "Two strangers, one umbrella", "Lisbon", "f/2.8 · 1/200s · ISO 400 · 50mm", 2023),
  PHOTO("b03", "3/2", U("1500382017468-9049fed747ef"), "Stairwell, 38th floor", "Frankfurt", "f/4 · 1/100s · ISO 800 · 28mm", 2023),
  PHOTO("b04", "3/2", U("1444723121867-7a241cacace9"), "Causeway, in B&W", "Hong Kong", "f/5.6 · 1/400s · ISO 100 · 28mm", 2024),
  PHOTO("b05", "2/3", U("1505765050516-f72dcac9c60e"), "Last train, Holborn", "London", "f/2.8 · 1/60s · ISO 3200 · 35mm", 2023),
  PHOTO("b06", "3/2", U("1485470733090-0aae1788d5af"), "Glass and cloud", "Berlin", "f/8 · 1/500s · ISO 100 · 24mm", 2023),
  PHOTO("b07", "3/2", U("1481349518771-20055b2a7b24"), "Crosswalk, three figures", "Tokyo", "f/4 · 1/250s · ISO 200 · 50mm", 2024),
  PHOTO("b08", "2/3", U("1421789665209-c9b2a435e3dc"), "Rooftop chimneys, Wedding", "Berlin", "f/5.6 · 1/200s · ISO 400 · 50mm", 2024),
];

const GALLERIES = {
  colour: {
    slug: "colour",
    name: "Colour",
    cover: U("1502602898657-3e91760cbb34", 1400),
    blurb: "Selected colour work, 2022–2024. Cities and the hours around their edges.",
    photos: COLOUR,
  },
  bw: {
    slug: "bw",
    name: "Black & White",
    cover: U("1469474968028-56623f02e42e", 1400),
    blurb: "A separate ledger. Mostly cities; the work that survived the conversion.",
    photos: BW,
  },
};

// --- JOURNAL ---
const JOURNAL = [
  {
    id: "j-01",
    date: "March 2024",
    title: "On returning to the same six blocks.",
    dek: "Two years of walking Kreuzberg before sunrise, and what stopped feeling repetitive.",
    cover: U("1493514789931-586cb221d7a7", 1200),
  },
  {
    id: "j-02",
    date: "January 2024",
    title: "Notes on printing at 308gsm.",
    dek: "Switching to Hahnemühle Photo Rag, and what it asked of the files.",
    cover: U("1500382017468-9049fed747ef", 1200),
  },
  {
    id: "j-03",
    date: "November 2023",
    title: "Holborn, every Tuesday.",
    dek: "A small ritual of one platform, one camera, and the last train south.",
    cover: U("1449034446853-66c86144b0ad", 1200),
  },
  {
    id: "j-04",
    date: "August 2023",
    title: "What I packed for forty days.",
    dek: "A single body, two primes, no zoom. The case for travelling lighter than feels safe.",
    cover: U("1502602898657-3e91760cbb34", 1200),
  },
];

// --- PROJECTS ---
const PROJECTS = [
  {
    id: "p-01",
    name: "Last Trains",
    years: "2023 — ongoing",
    count: 24,
    cover: U("1449034446853-66c86144b0ad", 1400),
    blurb: "Photographs from terminal platforms across Europe. Made between the last departure and the first sweep of the cleaning crew.",
  },
  {
    id: "p-02",
    name: "Six Blocks, Before Sunrise",
    years: "2022 — 2024",
    count: 18,
    cover: U("1493514789931-586cb221d7a7", 1400),
    blurb: "A two-year monograph of the same six blocks of Kreuzberg, photographed only in the hour before light.",
  },
  {
    id: "p-03",
    name: "Glass and Cloud",
    years: "2023",
    count: 12,
    cover: U("1485470733090-0aae1788d5af", 1400),
    blurb: "Postwar facades and the weather above them. A small study made entirely on overcast afternoons.",
  },
];

// --- PRINTS ---
const PRINTS = [
  {
    id: "pr-01",
    title: "Holborn, 11:47pm",
    year: "2023",
    cover: U("1449034446853-66c86144b0ad", 1200),
    edition: 12,
    paper: "Hahnemühle Photo Rag 308gsm",
    process: "Archival pigment print",
    signed: "Signed and numbered verso",
    sizes: [
      { sz: "30 × 45 cm", pr: "£180" },
      { sz: "50 × 75 cm", pr: "£420" },
      { sz: "75 × 110 cm", pr: "£780" },
    ],
  },
  {
    id: "pr-02",
    title: "Mistborn, March",
    year: "2024",
    cover: U("1469474968028-56623f02e42e", 1200),
    edition: 8,
    paper: "Hahnemühle Photo Rag 308gsm",
    process: "Archival pigment print",
    signed: "Signed and numbered verso",
    sizes: [
      { sz: "30 × 45 cm", pr: "£220" },
      { sz: "50 × 75 cm", pr: "£480" },
      { sz: "75 × 110 cm", pr: "£860" },
    ],
  },
  {
    id: "pr-03",
    title: "Chrysler, midtown rain",
    year: "2022",
    cover: U("1480714378408-67cf0d13bc1b", 1200),
    edition: 15,
    paper: "Hahnemühle Photo Rag 308gsm",
    process: "Archival pigment print",
    signed: "Signed and numbered verso",
    sizes: [
      { sz: "30 × 45 cm", pr: "£180" },
      { sz: "50 × 75 cm", pr: "£420" },
      { sz: "75 × 110 cm", pr: "£780" },
    ],
  },
  {
    id: "pr-04",
    title: "Two strangers, one umbrella",
    year: "2023",
    cover: U("1518563259479-d003c05a6507", 1200),
    edition: 10,
    paper: "Hahnemühle Photo Rag 308gsm",
    process: "Archival pigment print",
    signed: "Signed and numbered verso",
    sizes: [
      { sz: "30 × 45 cm", pr: "£200" },
      { sz: "50 × 75 cm", pr: "£440" },
      { sz: "75 × 110 cm", pr: "£820" },
    ],
  },
  {
    id: "pr-05",
    title: "Causeway, after the storm",
    year: "2024",
    cover: U("1444723121867-7a241cacace9", 1200),
    edition: 10,
    paper: "Hahnemühle Photo Rag 308gsm",
    process: "Archival pigment print",
    signed: "Signed and numbered verso",
    sizes: [
      { sz: "30 × 45 cm", pr: "£200" },
      { sz: "50 × 75 cm", pr: "£460" },
      { sz: "75 × 110 cm", pr: "£840" },
    ],
  },
  {
    id: "pr-06",
    title: "Roppongi crossing",
    year: "2024",
    cover: U("1490806843957-31f4c9a91c65", 1200),
    edition: 10,
    paper: "Hahnemühle Photo Rag 308gsm",
    process: "Archival pigment print",
    signed: "Signed and numbered verso",
    sizes: [
      { sz: "30 × 45 cm", pr: "£180" },
      { sz: "50 × 75 cm", pr: "£420" },
      { sz: "75 × 110 cm", pr: "£780" },
    ],
  },
];

// --- ABOUT (exhibitions, equipment, press) ---
const ABOUT = {
  portrait: U("1535713875002-d1d0cf377fde", 900),
  bio: [
    "Lyko Landscapes is the working name of an amateur photographer based in London.",
    "The work is made on foot, mostly before light, mostly alone. Cities, travel, the in-between hours of street life.",
    "Prints are produced in small editions on cotton rag. New work appears in the journal, on no particular schedule.",
  ],
  equipment: [
    { name: "Leica Q3 · 28mm", yr: "Daily" },
    { name: "Sony a7 IV · 35mm 1.4 GM", yr: "Cities" },
    { name: "Sony a7 IV · 85mm 1.8", yr: "Portraits" },
    { name: "Hasselblad 500c/m · 80mm Planar", yr: "Film, occasional" },
    { name: "Ilford HP5 Plus 400, Kodak Portra 400", yr: "Stocks" },
  ],
  exhibitions: [
    { name: "Group show — Photo London 2024, Discovery wall", yr: "May 2024" },
    { name: "Solo — Six Blocks, Before Sunrise, The Print Space, London", yr: "Feb 2024" },
    { name: "Group show — Travel Photographer of the Year, finalist", yr: "Nov 2023" },
    { name: "Solo — Last Trains, Spazio Maiocchi, Milan", yr: "Sep 2023" },
  ],
  press: [
    { name: "Aesthetica — \"The quiet ledger of a London commute\"", yr: "Issue 117" },
    { name: "It's Nice That — Profile, online", yr: "Mar 2024" },
    { name: "Phases Magazine — Portfolio feature", yr: "Vol. 9" },
  ],
};

window.LL = { HERO, GALLERIES, JOURNAL, PROJECTS, PRINTS, ABOUT };
