export const SEED_CATEGORIES = [
  {
    slug: "heritage-architecture",
    name: "Heritage & Architecture",
    tagline: "Iconic monuments & geometric motifs",
    description:
      "Architectural archways, heraldic crests, and crisp piped symmetries stitched onto structured cotton canvas duck.",
    image: "/assets/design-01.jpg",
    displayOrder: 1
  },
  {
    slug: "royal-wildlife",
    name: "Royal Wildlife",
    tagline: "Peacocks, elephants & Rajasthani camels",
    description:
      "Expressive Indian court motifs rich with bead embellishment, colorful saddlework, and tactile jardozi embroidery.",
    image: "/assets/design-10.jpg",
    displayOrder: 2
  },
  {
    slug: "floral-lotus",
    name: "Floral & Lotus",
    tagline: "Botanical blooms & pearl vines",
    description:
      "Serene lotus medallions and sweeping floral vines accented with hand-sewn pearls and warm metallic thread.",
    image: "/assets/design-03.jpg",
    displayOrder: 3
  }
];

export const SEED_PRODUCTS = [
  {
    id: "taj-mahal-heritage",
    designNumber: "01",
    name: "Taj Mahal Heritage",
    category: "Heritage & Architecture",
    categorySlug: "heritage-architecture",
    colorway: "Midnight Navy & Gold",
    fabric: "Cotton canvas duck",
    craft: ["Thread Embroidery", "Jardozi Work", "Bead Embellishment"],
    sizes: [
      { label: "16 × 16 in", cm: "40 × 40 cm", price: 28 },
      { label: "18 × 18 in", cm: "45 × 45 cm", price: 32 },
      { label: "20 × 20 in", cm: "50 × 50 cm", price: 36 }
    ],
    moq: "10 pieces per design (samples available)",
    image: "/assets/design-01.jpg",
    featured: true,
    shortDesc:
      "Deep navy cotton canvas framed with architectural Taj Mahal gold thread embroidery and corner lotus blooms.",
    description:
      "An heirloom-inspired centerpiece crafted on heavyweight cotton canvas duck. Fine gold thread traces the iconic Taj Mahal archways and minarets, accented with hand-placed pink lotus corners and tailored gold piping."
  },
  {
    id: "twin-peacock-elegance",
    designNumber: "02",
    name: "Twin Peacock Elegance",
    category: "Royal Wildlife",
    categorySlug: "royal-wildlife",
    colorway: "Warm Ivory & Gold",
    fabric: "Cotton canvas duck",
    craft: ["Thread Embroidery", "Pearl Accents", "Bead Embellishment"],
    sizes: [
      { label: "16 × 16 in", cm: "40 × 40 cm", price: 26 },
      { label: "18 × 18 in", cm: "45 × 45 cm", price: 30 },
      { label: "20 × 20 in", cm: "50 × 50 cm", price: 34 }
    ],
    moq: "10 pieces per design (samples available)",
    image: "/assets/design-02.jpg",
    featured: true,
    shortDesc:
      "Symmetrical gold-embroidered peacocks flanking a crimson floral stem on tactile ivory cotton canvas.",
    description:
      "Celebrating classic Indian court artistry, two richly textured peacocks face a blooming crimson and gold floral vine. Tiny seed pearls and metallic threads catch soft daylight against natural unbleached canvas."
  },
  {
    id: "lotus-garden",
    designNumber: "03",
    name: "Lotus Garden",
    category: "Floral & Lotus",
    categorySlug: "floral-lotus",
    colorway: "Terracotta & Gold",
    fabric: "Cotton canvas duck",
    craft: ["Thread Embroidery", "Pearl Accents", "Jardozi Work"],
    sizes: [
      { label: "16 × 16 in", cm: "40 × 40 cm", price: 27 },
      { label: "18 × 18 in", cm: "45 × 45 cm", price: 31 },
      { label: "20 × 20 in", cm: "50 × 50 cm", price: 35 }
    ],
    moq: "10 pieces per design (samples available)",
    image: "/assets/design-03.jpg",
    featured: true,
    shortDesc:
      "Warm terracotta cotton canvas centered with an intricate gold, bead, and pearl blooming lotus medallion.",
    description:
      "Set against earthy terracotta-rust cotton canvas duck, a radiant lotus medallion unfolds in layered gold threadwork, raised beads, and soft pearl highlights—ideal for warm, curated living spaces."
  },
  {
    id: "royal-elephant-medallion",
    designNumber: "04",
    name: "Royal Elephant Medallion",
    category: "Royal Wildlife",
    categorySlug: "royal-wildlife",
    colorway: "Terracotta & Gold",
    fabric: "Cotton canvas duck",
    craft: ["Jardozi Work", "Bead Embellishment", "Thread Embroidery"],
    sizes: [
      { label: "16 × 16 in", cm: "40 × 40 cm", price: 28 },
      { label: "18 × 18 in", cm: "45 × 45 cm", price: 32 },
      { label: "20 × 20 in", cm: "50 × 50 cm", price: 36 }
    ],
    moq: "10 pieces per design (samples available)",
    image: "/assets/design-04.jpg",
    featured: false,
    shortDesc:
      "Caparisoned ceremonial elephant framed inside a finely beaded gold medallion on rust-red canvas.",
    description:
      "Pairs effortlessly with Lotus Garden. Hand-worked metallic jardozi stitches and tiny glass beads bring ceremonial warmth and unmistakable tactile depth to boutique sofa displays."
  },
  {
    id: "golden-eagle-crest",
    designNumber: "05",
    name: "Golden Eagle Crest",
    category: "Heritage & Architecture",
    categorySlug: "heritage-architecture",
    colorway: "Cream & Navy Piping",
    fabric: "Cotton canvas duck",
    craft: ["Thread Embroidery", "Bead Embellishment"],
    sizes: [
      { label: "16 × 16 in", cm: "40 × 40 cm", price: 26 },
      { label: "18 × 18 in", cm: "45 × 45 cm", price: 30 },
      { label: "20 × 20 in", cm: "50 × 50 cm", price: 34 }
    ],
    moq: "10 pieces per design (samples available)",
    image: "/assets/design-05.jpg",
    featured: false,
    shortDesc:
      "Crisp ivory canvas bordered in dark navy piping with an expressive embroidered eagle crest and laurel wreath.",
    description:
      "A bold transitional statement piece combining Western heraldic poise with skilled Indian needlework. Heavyweight cotton canvas duck gives the crest crisp structure without losing softness."
  },
  {
    id: "pearl-floral-elegance",
    designNumber: "06",
    name: "Pearl Floral Elegance",
    category: "Floral & Lotus",
    categorySlug: "floral-lotus",
    colorway: "Natural Cream & Pearl",
    fabric: "Cotton canvas duck",
    craft: ["Pearl Accents", "Thread Embroidery", "Jardozi Work"],
    sizes: [
      { label: "16 × 16 in", cm: "40 × 40 cm", price: 29 },
      { label: "18 × 18 in", cm: "45 × 45 cm", price: 33 },
      { label: "20 × 20 in", cm: "50 × 50 cm", price: 37 }
    ],
    moq: "10 pieces per design (samples available)",
    image: "/assets/design-06.jpg",
    featured: true,
    shortDesc:
      "Sweeping golden floral vines and hand-stitched pearls across calm, textured cream cotton canvas.",
    description:
      "Subtle tonal luxury for quiet, neutral interiors. Curving gold threadwork and hand-sewn pearls create gentle dimension that pairs effortlessly with linen armchairs and woven throws."
  },
  {
    id: "traditional-lotus-motif",
    designNumber: "07",
    name: "Traditional Lotus Motif",
    category: "Floral & Lotus",
    categorySlug: "floral-lotus",
    colorway: "Ivory, Crimson & Gold",
    fabric: "Cotton canvas duck",
    craft: ["Jardozi Work", "Thread Embroidery", "Pearl Accents"],
    sizes: [
      { label: "16 × 16 in", cm: "40 × 40 cm", price: 27 },
      { label: "18 × 18 in", cm: "45 × 45 cm", price: 31 },
      { label: "20 × 20 in", cm: "50 × 50 cm", price: 35 }
    ],
    moq: "10 pieces per design (samples available)",
    image: "/assets/design-07.jpg",
    featured: false,
    shortDesc:
      "Ornate crimson, emerald, and gold lotus centerpiece framed inside a scalloped Mughal arch border.",
    description:
      "Inspired by classical Indian architectural niches, this design balances rich jewel-toned threadwork against bright natural ivory canvas—a natural conversation piece for curated rooms."
  },
  {
    id: "blue-gold-infinity-set",
    designNumber: "08",
    name: "Blue-Gold Infinity Set",
    category: "Heritage & Architecture",
    categorySlug: "heritage-architecture",
    colorway: "Ivory & Royal Navy",
    fabric: "Cotton canvas duck",
    craft: ["Bead Embellishment", "Thread Embroidery", "Pearl Accents"],
    sizes: [
      { label: "16 × 16 in", cm: "40 × 40 cm", price: 25 },
      { label: "18 × 18 in", cm: "45 × 45 cm", price: 29 },
      { label: "20 × 20 in", cm: "50 × 50 cm", price: 33 }
    ],
    moq: "10 pieces per design (samples available)",
    image: "/assets/design-08.jpg",
    featured: false,
    shortDesc:
      "Clean navy-piped cotton canvas cushions with symmetrical cobalt and gold beaded infinity motifs.",
    description:
      "Designed for modular sofa styling in pairs or quartets. Crisp royal-navy piping frames a balanced geometric floral emblem lifted by fine blue glass beads and gold thread."
  },
  {
    id: "royal-camel-motif",
    designNumber: "09",
    name: "Royal Camel Motif",
    category: "Royal Wildlife",
    categorySlug: "royal-wildlife",
    colorway: "Cream & Desert Jewel",
    fabric: "Cotton canvas duck",
    craft: ["Thread Embroidery", "Bead Embellishment", "Jardozi Work"],
    sizes: [
      { label: "16 × 16 in", cm: "40 × 40 cm", price: 28 },
      { label: "18 × 18 in", cm: "45 × 45 cm", price: 32 },
      { label: "20 × 20 in", cm: "50 × 50 cm", price: 36 }
    ],
    moq: "10 pieces per design (samples available)",
    image: "/assets/design-09.jpg",
    featured: false,
    shortDesc:
      "Celebrated Rajasthani camel embroidered in vibrant saddle motifs with tactile tassels and dark piping.",
    description:
      "Each camel cushion carries playful folk character—bright emerald, crimson, and gold jardozi saddlework with delicate hanging accents stitched onto durable, matte cotton canvas."
  },
  {
    id: "royal-elephant-handwork",
    designNumber: "10",
    name: "Royal Elephant Handwork",
    category: "Royal Wildlife",
    categorySlug: "royal-wildlife",
    colorway: "Cream & Crimson-Blue",
    fabric: "Cotton canvas duck",
    craft: ["Jardozi Work", "Bead Embellishment", "Pearl Accents"],
    sizes: [
      { label: "16 × 16 in", cm: "40 × 40 cm", price: 29 },
      { label: "18 × 18 in", cm: "45 × 45 cm", price: 33 },
      { label: "20 × 20 in", cm: "50 × 50 cm", price: 37 }
    ],
    moq: "10 pieces per design (samples available)",
    image: "/assets/design-10.jpg",
    featured: false,
    shortDesc:
      "Vibrant hand-embroidered royal elephant adorned in crimson, cobalt, and shimmering jardozi detail.",
    description:
      "Our signature artisan showpiece. Layered crimson and cobalt threadwork, tiny mirrors, and hand-stitched pearls turn a classic Indian motif into a standout heirloom cushion cover."
  }
];
