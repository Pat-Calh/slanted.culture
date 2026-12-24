export const frames = [
  {
    title: "Last Light",
    tag: "Track",
    alt: "White coupe drifting past pines at sunset",
    copy: "One last lap before the light drops behind the trees. A thin line of red cuts through the smoke.",
    story: "The last lap",
    text: "Just before sunset, the tree line throws a shadow across the entry to the corner. The headlights appear first. For a fraction of a second, the car is in shade while the smoke behind it is still catching the sun. That split is the whole idea behind Last Light.",
    note: "Try a slower shutter from a designated viewing area. Follow the door of the car through the corner and keep moving after the shutter closes.",
  },
  {
    title: "After Hours",
    tag: "Street",
    alt: "Red sports coupe under a Tokyo overpass in the rain",
    copy: "Four red lights, two strips of wet asphalt and a quiet moment under the expressway.",
    story: "Waiting out the rain",
    text: "The rain stopped about ten minutes before the city went dark. Under the expressway, water settled into the grooves of the road. Each passing headlight drew a fresh line across it. We imagined a red coupe standing still in the middle of all that movement.",
    note: "Look down before setting a tripod. A few inches of height can turn a broken reflection into an unbroken stripe of red.",
  },
  {
    title: "Hard Lines",
    tag: "Detail",
    alt: "Monochrome close-up of polished wheel and riveted fender",
    copy: "A study of polished metal, black rubber and the narrow space between wheel and arch.",
    story: "The beauty of the gap",
    text: "A row of fasteners follows the curve of the arch. Just below, the rim catches a much thinner line of light. Crop away the rest of the body and the two curves become a portrait of the work that went into the fit.",
    note: "Move sideways until a strip of open sky reflects in the lip of the wheel. Protect that highlight and let the inner barrel fall into shadow.",
  },
];
export const sizes = ["12 × 18 in", "16 × 24 in"];
export const price = (i: number) => (i ? 55 : 35);
export const photo = (i: number) => "/frame" + i + ".jpg";

export const merch = [
  {
    title: "Logo Tee",
    tag: "Apparel",
    alt: "Black tee with large Slanted Culture back print at a car meet",
    copy: "Heavyweight black tee. Full back logo print.",
    price: 35,
    photo: "/tee-lifestyle.png",
  },
  {
    title: "Logo Stickers",
    tag: "Stickers",
    alt: "Stack of die-cut Slanted Culture logo stickers",
    copy: "Die-cut vinyl stickers. Pack of 3.",
    price: 8,
    photo: "/merch-grid-2.png",
  },
  {
    title: "Keychain",
    tag: "Accessories",
    alt: "Black and red Slanted Culture keychain",
    copy: "Embroidered keychain with metal ring.",
    price: 12,
    photo: "/merch-grid-1.png",
  },
  {
    title: "Wristband",
    tag: "Accessories",
    alt: "Black terry wristband with embroidered logo",
    copy: "Soft terry wristband with logo patch.",
    price: 10,
    photo: "/merch-grid-1.png",
  },
  {
    title: "Car Tag",
    tag: "Accessories",
    alt: "Die-cut car-shaped air freshener with logo",
    copy: "Die-cut hanging tag. Fits any rearview mirror.",
    price: 10,
    photo: "/merch-grid-2.png",
  },
  {
    title: "Coasters",
    tag: "Accessories",
    alt: "Stack of motorcycle-themed coasters with logo",
    copy: "Set of 4. Motorcycle graphic + logo.",
    price: 15,
    photo: "/merch-grid-1.png",
  },
];
export const merchPhoto = (i: number) => merch[i]?.photo || "/SlantedLogo.png";
