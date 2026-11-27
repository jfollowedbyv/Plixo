// Catalogue data. Every product is one-of-a-kind (stock 1) unless noted.

export const CATEGORIES = [
  { id: "audio", label: "Audio", blurb: "Radios, players and boomboxes" },
  { id: "cameras", label: "Cameras", blurb: "Film SLRs, instants and Super 8" },
  { id: "gaming", label: "Gaming", blurb: "Consoles, handhelds and sticks" },
  { id: "watches", label: "Watches", blurb: "Digital, LED and dress classics" },
  { id: "clothes", label: "Clothes", blurb: "Jackets, sneakers and more" },
  { id: "collectibles", label: "Collectibles", blurb: "Toys, lamps and curios" },
];

export const ERAS = [
  { id: "70s", label: "70s", title: "The Seventies", image: "assets/img/scenes/era-70s.webp", blurb: "Walnut, warm light and wax that never stops moving." },
  { id: "80s", label: "80s", title: "The Eighties", image: "assets/img/scenes/era-80s.webp", blurb: "Neon, mixtapes and the birth of the boombox." },
  { id: "90s", label: "90s", title: "The Nineties", image: "assets/img/scenes/era-90s.webp", blurb: "CRT glow, colour-block and pocket-sized play." },
  { id: "y2k", label: "Y2K", title: "Y2K", image: "assets/img/scenes/era-y2k.webp", blurb: "Translucent plastic and the turn of the millennium." },
];

export const CONDITIONS = {
  mint: { label: "Mint", text: "Like new. No visible wear, fully working, often with original box or parts." },
  excellent: { label: "Excellent", text: "Light, honest signs of use. Fully tested and working as it should." },
  good: { label: "Good", text: "Visible wear that tells a story. Fully tested and working; flaws are photographed." },
};

const img = (name) => `assets/img/products/${name}.webp`;

export const PRODUCTS = [
  {
    id: "pocket-cassette-player", name: "Pocket Cassette Player", tagline: "Mixtapes, on the move",
    category: "audio", era: "80s", year: 1984, condition: "excellent", price: 6499, compareAt: 7999,
    image: img("hero-cassette"), badge: "Best seller",
    description: "The pocket player that made the commute personal. Brushed metal body, a clear cassette window and orange foam headphones that are as soft as the day they were made. We cleaned the heads, replaced the drive belt and tested it with ninety minutes of our own mixtapes.",
    specs: { Format: "Compact cassette", Power: "2 × AA", Output: "3.5 mm headphone", Includes: "Foam-pad headphones, one blank C90" },
  },
  {
    id: "walnut-transistor-radio", name: "Walnut Transistor Radio", tagline: "Tune into nostalgia",
    category: "audio", era: "70s", year: 1972, condition: "excellent", price: 4999,
    image: img("radio"), badge: "Best seller",
    description: "A real-walnut cabinet with a woven brass grille and two cream dials that click exactly the way you hope they will. Picks up AM and FM clearly after a full recap and alignment.",
    specs: { Bands: "AM / FM", Power: "Mains, 230 V", Cabinet: "Solid walnut", Size: "32 × 20 × 12 cm" },
  },
  {
    id: "street-beat-boombox", name: "Street Beat Boombox", tagline: "Built for block parties",
    category: "audio", era: "80s", year: 1986, condition: "good", price: 8999,
    image: img("boombox"), badge: "New",
    description: "Twin speakers, a chrome handle and enough volume to move a whole street. Both cassette decks play and record; the radio is clean. Light scuffs on the base from a life well lived.",
    specs: { Decks: "Dual cassette, dubbing", Radio: "AM / FM stereo", Power: "Mains or 8 × D", Weight: "4.8 kg" },
  },
  {
    id: "walnut-record-player", name: "Walnut Record Player", tagline: "Spin it like it's '76",
    category: "audio", era: "70s", year: 1976, condition: "excellent", price: 14999,
    image: img("turntable"),
    description: "Belt-drive turntable in a walnut plinth with a smoked dust cover. New belt, new stylus and a speed check at both 33 and 45. Plays warm and steady.",
    specs: { Drive: "Belt", Speeds: "33⅓ / 45 rpm", Cartridge: "Moving magnet, new stylus", Output: "RCA (phono)" },
  },
  {
    id: "35mm-film-slr", name: "35mm Film SLR", tagline: "Every frame counts",
    category: "cameras", era: "70s", year: 1978, condition: "excellent", price: 12499,
    image: img("slr-camera"), badge: "New",
    description: "All-mechanical SLR with a bright viewfinder and a fast 50 mm lens. Light seals replaced, shutter speeds tested from 1 s to 1/1000. A test roll comes back sharp and evenly exposed.",
    specs: { Format: "35 mm film", Lens: "50 mm f/1.8", Shutter: "Mechanical, 1–1/1000 s", Includes: "Leather strap, lens cap" },
  },
  {
    id: "instant-film-camera", name: "Instant Film Camera", tagline: "Shake it like a… print",
    category: "cameras", era: "80s", year: 1982, condition: "good", price: 7999,
    image: img("instant-camera"), badge: "Best seller",
    description: "Point, press, and watch the moment appear in your hand. Rollers cleaned, flash tested and a fresh pack shot to confirm it ejects every time. Takes currently available instant film.",
    specs: { Format: "Square instant film", Focus: "Fixed", Flash: "Built-in", Power: "From film pack" },
  },
  {
    id: "super-8-movie-camera", name: "Super 8 Movie Camera", tagline: "Home movies, the original",
    category: "cameras", era: "70s", year: 1974, condition: "good", price: 9499,
    image: img("super8-camera"),
    description: "Pistol-grip Super 8 with a power zoom and a whirr that sounds like summer holidays. Motor, zoom and light meter all work; a sample cartridge was shot and developed.",
    specs: { Format: "Super 8 cartridge", Zoom: "Power zoom 8–40 mm", Speeds: "18 / 24 fps", Power: "4 × AA" },
  },
  {
    id: "pocket-handheld-console", name: "Pocket Handheld Console", tagline: "Green screen, endless hours",
    category: "gaming", era: "90s", year: 1991, condition: "excellent", price: 5499,
    image: img("handheld-console"), badge: "Best seller",
    description: "The grey brick that lived in every school bag. Screen has no dead lines, buttons are crisp after a deep clean, and the speaker still chirps.",
    specs: { Screen: "Reflective green-tint LCD", Power: "4 × AA", Ports: "Link cable, headphones", Includes: "One cartridge" },
  },
  {
    id: "8-bit-home-console", name: "8-Bit Home Console", tagline: "Blow on the cartridge",
    category: "gaming", era: "80s", year: 1987, condition: "good", price: 7499,
    image: img("home-console"),
    description: "A front-loading 8-bit console with two original controllers. New 72-pin connector, so cartridges boot first time — no blowing required (though we won't stop you).",
    specs: { Output: "Composite AV", Controllers: "2 wired", Includes: "One cartridge, AV cable", Region: "PAL" },
  },
  {
    id: "arcade-fight-stick", name: "Arcade Fight Stick", tagline: "Coin-op feel at home",
    category: "gaming", era: "y2k", year: 2000, condition: "mint", price: 4299,
    image: img("arcade-stick"), badge: "New",
    description: "A ball-top stick and six candy-coloured buttons in a heavy steel case. Barely used, with clicky microswitches and a fresh USB adapter for modern machines.",
    specs: { Layout: "8-way stick, 6 buttons", Connection: "USB (adapter included)", Case: "Steel, rubber feet", Weight: "2.1 kg" },
  },
  {
    id: "steel-digital-watch", name: "Steel Digital Watch", tagline: "Alarm, chrono, legend",
    category: "watches", era: "90s", year: 1992, condition: "excellent", price: 3499,
    image: img("watch-digital"), badge: "Best seller",
    description: "The everyday digital everyone's dad wore. New battery and gaskets; alarm, stopwatch and backlight all tested. Bracelet adjusts with links included.",
    specs: { Display: "LCD", Functions: "Alarm, chrono, light", Case: "Stainless steel, 33 mm", Water: "Splash resistant" },
  },
  {
    id: "gold-dress-watch", name: "Gold Dress Watch", tagline: "Old money, on time",
    category: "watches", era: "70s", year: 1971, condition: "excellent", price: 11999,
    image: img("watch-gold"),
    description: "Slim gold-tone case, a champagne dial and a new brown leather strap. The hand-wound movement was serviced and keeps time within a few seconds a day.",
    specs: { Movement: "Hand-wound mechanical", Case: "Gold-tone, 34 mm", Strap: "New brown leather", Service: "Serviced Oct 2026" },
  },
  {
    id: "red-led-watch", name: "Red LED Watch", tagline: "Press for the time",
    category: "watches", era: "70s", year: 1976, condition: "good", price: 6999,
    image: img("watch-led"), badge: "Rare",
    description: "Push the button and glowing red digits appear — space-age in 1976 and still a party trick today. All segments light evenly; light wear to the bracelet.",
    specs: { Display: "Red LED", Power: "2 × silver-oxide cells", Case: "Brushed steel, 38 mm", Bracelet: "Integrated steel" },
  },
  {
    id: "colour-block-windbreaker", name: "Colour-block Windbreaker", tagline: "Peak '90s energy",
    category: "clothes", era: "90s", year: 1993, condition: "excellent", price: 3999,
    image: img("windbreaker"), badge: "New",
    description: "Lime, violet and black nylon shell with a full zip and elastic cuffs. Lightweight, packs small, and matches our logo a little too well.",
    specs: { Size: "L (fits M–L)", Material: "Nylon shell, mesh lining", "Pit to pit": "61 cm", Care: "Hand wash cold" },
  },
  {
    id: "varsity-letterman-jacket", name: "Varsity Letterman Jacket", tagline: "Homecoming, every day",
    category: "clothes", era: "80s", year: 1988, condition: "good", price: 5999,
    image: img("varsity-jacket"),
    description: "Black wool body, cream leather sleeves and striped ribbing. No patches, so it's ready for yours. Small mark on the left cuff, shown in photos.",
    specs: { Size: "M", Material: "Wool body, leather sleeves", "Pit to pit": "57 cm", Care: "Specialist clean" },
  },
  {
    id: "court-high-tops", name: "Court High-tops", tagline: "Fresh off the hardwood",
    category: "clothes", era: "90s", year: 1991, condition: "mint", price: 7499,
    image: img("hightop-sneaker"),
    description: "Unworn leather high-tops with orange accents and a gum sole. Kept in their box for decades; we added new laces for wearing.",
    specs: { Size: "UK 9 / EU 43", Upper: "Leather", Sole: "Gum rubber", Includes: "Original + spare laces" },
  },
  {
    id: "tin-wind-up-robot", name: "Tin Wind-up Robot", tagline: "Clockwork charm",
    category: "collectibles", era: "70s", year: 1970, condition: "good", price: 4999,
    image: img("tin-robot"), badge: "Best seller",
    description: "Teal tin-plate robot with a chest gauge and a wind-up key. The clockwork still marches him across the table; paint shows gentle age.",
    specs: { Material: "Lithographed tin", Height: "22 cm", Mechanism: "Clockwork, key wind", Note: "Display piece, not for children" },
  },
  {
    id: "rocket-lava-lamp", name: "Rocket Lava Lamp", tagline: "Groovy glow on",
    category: "collectibles", era: "70s", year: 1973, condition: "excellent", price: 2999,
    image: img("lava-lamp"),
    description: "Silver rocket base, yellow liquid and orange wax that starts flowing about an hour after you switch it on. New cord and bulb.",
    specs: { Height: "42 cm", Bulb: "New 25 W reflector", Cord: "New, India plug", "Warm-up": "45–60 minutes" },
  },
  {
    id: "3d-slide-viewer", name: "3D Slide Viewer", tagline: "Click into another world",
    category: "collectibles", era: "80s", year: 1981, condition: "good", price: 1999,
    image: img("slide-viewer"),
    description: "Red stereoscopic viewer with a satisfying advance lever and one picture reel. Lenses are clear; hold it to a window and you're somewhere else.",
    specs: { Material: "Plastic", Includes: "1 picture reel", Lenses: "Clear, scratch-free", Power: "None — daylight" },
  },
];

export const ARTICLES = [
  {
    id: "the-pencil-trick", title: "The pencil trick: a love letter to the cassette",
    tag: "Audio", date: "18 Nov 2026", read: "5 min read", image: "assets/img/scenes/journal-cassette.webp",
    excerpt: "Why a ninety-minute strip of magnetic tape still makes people sit down and listen.",
    body: [
      "Everyone who grew up with cassettes knows the move. A tape comes out of the player with a loop of brown ribbon trailing behind it, and before anyone says a word, someone reaches for a pencil.",
      "That small ritual says a lot about why the format refuses to disappear. Cassettes asked for your attention. You flipped them, rewound them, labelled them in your best handwriting and occasionally rescued them with stationery.",
      "## Made to be shared",
      "The mixtape was the cassette's real invention. Ninety minutes, two sides and a running order you agonised over. It was a playlist with postage, and it said things people couldn't say out loud.",
      "> A mixtape wasn't a list of songs. It was a letter with a soundtrack.",
      "## Buying one today",
      "If you're picking up a player, ask three questions: has the drive belt been replaced, have the heads been cleaned, and does it hold speed on a long track? Every player we sell is checked for all three, then played end to end with a full C90.",
      "Then find a pencil. You'll need it eventually.",
    ],
  },
  {
    id: "loading-your-first-roll", title: "Loading your first roll: a beginner's guide to 35mm",
    tag: "Cameras", date: "8 Nov 2026", read: "7 min read", image: "assets/img/scenes/journal-film.webp",
    excerpt: "Five calm steps to get film into a camera without fogging a single frame.",
    body: [
      "Loading film looks fiddly the first time and becomes muscle memory by the third. Here is the order we teach in the shop.",
      "## 1. Find some shade",
      "Film is light-tight in its canister, but direct sun can still fog the leader. Step into the shade or turn your back to the light.",
      "## 2. Open the back and seat the canister",
      "Lift the rewind knob, drop the canister into the left chamber, then push the knob back down so it locks in place.",
      "## 3. Thread the leader",
      "Pull the leader across to the take-up spool and tuck it into a slot. Fire and advance once so the sprockets catch both rows of holes.",
      "## 4. Close, then take up the slack",
      "Close the back and gently turn the rewind crank until you feel resistance. Now watch it spin as you advance: that's your proof the film is moving.",
      "> If the rewind knob turns when you advance, you're loaded. If it doesn't, open up and try again.",
      "## 5. Shoot two blanks",
      "Fire and advance twice to move past the exposed leader. The counter reads 1 and you're ready.",
    ],
  },
  {
    id: "pocket-power", title: "Pocket power: why handhelds still hook us",
    tag: "Gaming", date: "28 Oct 2026", read: "4 min read", image: "assets/img/scenes/journal-handhelds.webp",
    excerpt: "Four AA batteries, a green screen and a whole childhood. We asked collectors why they keep coming back.",
    body: [
      "Modern phones are more powerful than every handheld in this photo combined, yet these grey bricks still sell out the week they arrive.",
      "## Limits make the game",
      "With four shades of green and a tiny speaker, designers had to be inventive. That constraint gave us games that are instantly readable and impossible to put down.",
      "## They were built to survive",
      "Thick plastic, simple circuits and batteries you could buy anywhere. Most of the units we restore need only a deep clean, new contacts and a fresh screen polarizer.",
      "> Nobody ever charged a handheld. You just stole the batteries from the TV remote.",
      "## What to look for",
      "Check the screen for missing lines, listen for crackle in the speaker and make sure the battery contacts are free of corrosion. Ours ship with all three sorted.",
    ],
  },
];

export const FREE_SHIPPING_AT = 4999;
export const SHIPPING_FEE = 149;

export const formatINR = (n) => "₹" + n.toLocaleString("en-IN");
export const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
export const categoryLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label ?? id;
export const eraLabel = (id) => ERAS.find((e) => e.id === id)?.label ?? id;
