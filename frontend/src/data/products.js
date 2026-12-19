/**
 * Local Product Data Layer - Kesar Kreation Threads
 * Standalone frontend data for handcrafted embroidered cotton canvas cushion covers
 * All product images are statically imported from src/assets/product images/
 * so Vite bundles them cleanly with zero broken paths.
 */

import cushion01 from '../assets/product images/cushion_01.png';
import cushion02 from '../assets/product images/cushion_02.png';
import cushion03 from '../assets/product images/cushion_03.png';
import cushion04 from '../assets/product images/cushion_04.png';
import cushion05 from '../assets/product images/cushion_05.png';
import cushion06 from '../assets/product images/cushion_06.png';
import cushion07 from '../assets/product images/cushion_07.png';
import cushion08 from '../assets/product images/cushion_08.png';
import cushion09 from '../assets/product images/cushion_09.png';
import cushion10 from '../assets/product images/cushion_10.png';

export const CURRENCY_SYMBOL = '₹';
export const FREE_SHIPPING_THRESHOLD = 5000;
export const STANDARD_SHIPPING_FEE = 199;

export const CATEGORIES = [
  {
    id: 'heritage-architecture',
    name: 'Heritage & Architecture',
    slug: 'heritage-architecture',
    description: 'Mughal monuments, scalloped cartouches, crimson medallions, and golden jaali latticework',
    image: cushion02,
    productCount: 4,
  },
  {
    id: 'royal-wildlife',
    name: 'Royal Wildlife',
    slug: 'royal-wildlife',
    description: 'Regal peacock and caparisoned elephant motifs inspired by Rajasthani court miniatures',
    image: cushion05,
    productCount: 2,
  },
  {
    id: 'floral-lotus',
    name: 'Floral & Lotus',
    slug: 'floral-lotus',
    description: 'Hand-embroidered saffron lotus blooms, crimson vines, and symmetrical Mughal botanicals',
    image: cushion01,
    productCount: 4,
  },
];

export const PRODUCTS = [
  {
    id: 'prod-001',
    designNumber: 'KKT-FL-001',
    name: 'Golden Saffron Lotus',
    category: 'floral-lotus',
    colorway: 'Ivory, Saffron & Gold',
    swatchHex: '#C96A28',
    fabric: '100% Cotton Canvas Duck (320 GSM)',
    craft: ['Hand Embroidery', 'Zardozi Work', 'Thread Painting'],
    sizes: [
      { value: '16x16', label: '16" × 16"', cm: '40 × 40 cm', price: 450, stock: 65 },
      { value: '18x18', label: '18" × 18"', cm: '45 × 45 cm', price: 520, stock: 50 },
      { value: '20x20', label: '20" × 20"', cm: '50 × 50 cm', price: 590, stock: 35 },
      { value: '24x24', label: '24" × 24"', cm: '60 × 60 cm', price: 720, stock: 20 },
    ],
    moq: 10,
    stock: 170,
    image: cushion01,
    gallery: [cushion01, cushion08, cushion10],
    featured: true,
    isBestseller: true,
    isNew: false,
    onSale: false,
    salePrice: null,
    shortDesc: 'Radiant saffron lotus with antique gold scrolling vines on ivory cotton canvas',
    description: 'A luminous blooming lotus embroidered in layered saffron, terracotta, and gold threads on heavy ivory cotton canvas. Framed by symmetrical curving leaves and finished with golden cord piping and a concealed zipper for a tailored luxury finish.',
    rating: 4.9,
    reviewCount: 42,
    tags: ['bestseller', 'lotus', 'saffron', 'zardozi', 'ivory'],
    care: 'Dry clean recommended',
    closure: 'Concealed YKK zipper',
    origin: 'Jaipur, Rajasthan',
    weight: 0.34,
    leadTime: 'In stock — ships in 2–4 business days',
  },
  {
    id: 'prod-002',
    designNumber: 'KKT-HA-001',
    name: 'Taj Mahal Heritage',
    category: 'heritage-architecture',
    colorway: 'Midnight Navy & Gold',
    swatchHex: '#183147',
    fabric: '100% Cotton Canvas Duck (320 GSM)',
    craft: ['Hand Embroidery', 'Zardozi Work', 'Metallic Thread'],
    sizes: [
      { value: '16x16', label: '16" × 16"', cm: '40 × 40 cm', price: 540, stock: 45 },
      { value: '18x18', label: '18" × 18"', cm: '45 × 45 cm', price: 620, stock: 40 },
      { value: '20x20', label: '20" × 20"', cm: '50 × 50 cm', price: 690, stock: 25 },
      { value: '24x24', label: '24" × 24"', cm: '60 × 60 cm', price: 840, stock: 12 },
    ],
    moq: 10,
    stock: 122,
    image: cushion02,
    gallery: [cushion02, cushion04, cushion07],
    featured: true,
    isBestseller: true,
    isNew: true,
    onSale: false,
    salePrice: null,
    shortDesc: 'Iconic Taj Mahal silhouette stitched in champagne gold over deep midnight navy',
    description: 'Meticulously hand-embroidered architectural detailing brings the Taj Mahal to life against rich midnight navy cotton canvas. Delicate coral corner blossoms and metallic gold piping frame this signature collector piece.',
    rating: 4.9,
    reviewCount: 56,
    tags: ['bestseller', 'heritage', 'taj-mahal', 'navy', 'zardozi'],
    care: 'Dry clean only',
    closure: 'Concealed YKK zipper',
    origin: 'Jaipur, Rajasthan',
    weight: 0.36,
    leadTime: 'In stock — ships in 2–4 business days',
  },
  {
    id: 'prod-003',
    designNumber: 'KKT-FL-002',
    name: 'Crimson Blossom Vine',
    category: 'floral-lotus',
    colorway: 'Ivory, Gold & Crimson',
    swatchHex: '#8E171B',
    fabric: '100% Cotton Canvas Duck (300 GSM)',
    craft: ['Hand Embroidery', 'Aari Work', 'Thread Painting'],
    sizes: [
      { value: '16x16', label: '16" × 16"', cm: '40 × 40 cm', price: 420, stock: 70 },
      { value: '18x18', label: '18" × 18"', cm: '45 × 45 cm', price: 490, stock: 55 },
      { value: '20x20', label: '20" × 20"', cm: '50 × 50 cm', price: 560, stock: 40 },
      { value: '24x24', label: '24" × 24"', cm: '60 × 60 cm', price: 680, stock: 18 },
    ],
    moq: 10,
    stock: 183,
    image: cushion03,
    gallery: [cushion03, cushion01, cushion09],
    featured: false,
    isBestseller: false,
    isNew: false,
    onSale: true,
    salePrice: 360,
    discountPercent: 14,
    shortDesc: 'Sweeping golden botanical vines accented with deep crimson star blossoms',
    description: 'Flowing antique gold foliage weaves effortlessly across warm ivory cotton canvas, punctuated by velvety crimson floral blooms with bright gold centers. An easy styling anchor for neutral sofas, beds, and boutique window displays.',
    rating: 4.7,
    reviewCount: 28,
    tags: ['floral', 'vine', 'crimson', 'sale', 'ivory'],
    care: 'Dry clean recommended',
    closure: 'Concealed YKK zipper',
    origin: 'Jaipur, Rajasthan',
    weight: 0.31,
    leadTime: 'In stock — ships in 2–4 business days',
  },
  {
    id: 'prod-004',
    designNumber: 'KKT-HA-002',
    name: 'Royal Crimson Mandala',
    category: 'heritage-architecture',
    colorway: 'Deep Crimson & Gold',
    swatchHex: '#A11D1E',
    fabric: '100% Cotton Canvas Duck (320 GSM)',
    craft: ['Hand Embroidery', 'Zardozi Work', 'Aari Work'],
    sizes: [
      { value: '16x16', label: '16" × 16"', cm: '40 × 40 cm', price: 490, stock: 50 },
      { value: '18x18', label: '18" × 18"', cm: '45 × 45 cm', price: 560, stock: 38 },
      { value: '20x20', label: '20" × 20"', cm: '50 × 50 cm', price: 640, stock: 24 },
      { value: '24x24', label: '24" × 24"', cm: '60 × 60 cm', price: 780, stock: 10 },
    ],
    moq: 10,
    stock: 122,
    image: cushion04,
    gallery: [cushion04, cushion07, cushion09],
    featured: true,
    isBestseller: false,
    isNew: true,
    onSale: false,
    salePrice: null,
    shortDesc: 'Statement gold floral mandala embroidered over textured royal crimson canvas',
    description: 'Inspired by imperial palace ceilings, this richly textured crimson cover spotlights a grand golden lotus mandala bordered by delicate scrollwork. Hand-finished with contrast gold cord piping for instant visual drama.',
    rating: 4.8,
    reviewCount: 34,
    tags: ['heritage', 'mandala', 'crimson', 'gold', 'statement'],
    care: 'Dry clean only',
    closure: 'Concealed YKK zipper',
    origin: 'Jaipur, Rajasthan',
    weight: 0.35,
    leadTime: 'In stock — ships in 2–4 business days',
  },
  {
    id: 'prod-005',
    designNumber: 'KKT-RW-001',
    name: 'Imperial Peacock Elegance',
    category: 'royal-wildlife',
    colorway: 'Ivory, Royal Blue & Gold',
    swatchHex: '#154B75',
    fabric: '100% Cotton Canvas Duck (320 GSM)',
    craft: ['Hand Embroidery', 'Thread Painting', 'Metallic Thread'],
    sizes: [
      { value: '16x16', label: '16" × 16"', cm: '40 × 40 cm', price: 520, stock: 42 },
      { value: '18x18', label: '18" × 18"', cm: '45 × 45 cm', price: 595, stock: 34 },
      { value: '20x20', label: '20" × 20"', cm: '50 × 50 cm', price: 675, stock: 22 },
      { value: '24x24', label: '24" × 24"', cm: '60 × 60 cm', price: 820, stock: 8 },
    ],
    moq: 10,
    stock: 106,
    image: cushion05,
    gallery: [cushion05, cushion06, cushion01],
    featured: true,
    isBestseller: true,
    isNew: false,
    onSale: false,
    salePrice: null,
    shortDesc: 'Graceful blue-and-gold peacock amidst embroidered golden botanical stems',
    description: 'India’s iconic royal bird is brought to life through dense silk-blend thread painting in cobalt, teal, and antique gold. Framed by sculpted floral vines on crisp ivory canvas, this design is a consistent boutique bestseller.',
    rating: 5.0,
    reviewCount: 49,
    tags: ['bestseller', 'peacock', 'wildlife', 'royal', 'blue'],
    care: 'Dry clean only',
    closure: 'Concealed YKK zipper',
    origin: 'Jaipur, Rajasthan',
    weight: 0.34,
    leadTime: 'In stock — ships in 2–4 business days',
  },
  {
    id: 'prod-006',
    designNumber: 'KKT-RW-002',
    name: 'Royal Elephant Procession',
    category: 'royal-wildlife',
    colorway: 'Ivory, Navy & Crimson',
    swatchHex: '#1A3448',
    fabric: '100% Cotton Canvas Duck (320 GSM)',
    craft: ['Hand Embroidery', 'Zardozi Work', 'Beadwork'],
    sizes: [
      { value: '16x16', label: '16" × 16"', cm: '40 × 40 cm', price: 510, stock: 36 },
      { value: '18x18', label: '18" × 18"', cm: '45 × 45 cm', price: 585, stock: 28 },
      { value: '20x20', label: '20" × 20"', cm: '50 × 50 cm', price: 660, stock: 16 },
      { value: '24x24', label: '24" × 24"', cm: '60 × 60 cm', price: 810, stock: 5 },
    ],
    moq: 10,
    stock: 85,
    image: cushion06,
    gallery: [cushion06, cushion05, cushion02],
    featured: true,
    isBestseller: false,
    isNew: true,
    onSale: true,
    salePrice: 445,
    discountPercent: 13,
    shortDesc: 'Caparisoned ceremonial elephant with ornate crimson-and-gold saddle cloth',
    description: 'Evoking Jaipur’s royal processions, this detailed elephant motif pairs deep indigo embroidery with a vibrant crimson-and-gold ceremonial blanket edged in delicate stitched tassels. Grounded on durable ivory cotton canvas.',
    rating: 4.8,
    reviewCount: 31,
    tags: ['elephant', 'wildlife', 'royal', 'sale', 'zardozi'],
    care: 'Dry clean only',
    closure: 'Concealed YKK zipper',
    origin: 'Jaipur, Rajasthan',
    weight: 0.36,
    leadTime: 'Low stock in 24×24 — ships in 2–4 business days',
  },
  {
    id: 'prod-007',
    designNumber: 'KKT-HA-003',
    name: 'Mughal Floral Cartouche',
    category: 'heritage-architecture',
    colorway: 'Sandstone, Gold & Ruby',
    swatchHex: '#B89552',
    fabric: '100% Cotton Canvas Duck (320 GSM)',
    craft: ['Hand Embroidery', 'Zardozi Work', 'Cutwork Accents'],
    sizes: [
      { value: '16x16', label: '16" × 16"', cm: '40 × 40 cm', price: 460, stock: 55 },
      { value: '18x18', label: '18" × 18"', cm: '45 × 45 cm', price: 530, stock: 45 },
      { value: '20x20', label: '20" × 20"', cm: '50 × 50 cm', price: 600, stock: 30 },
      { value: '24x24', label: '24" × 24"', cm: '60 × 60 cm', price: 730, stock: 14 },
    ],
    moq: 10,
    stock: 144,
    image: cushion07,
    gallery: [cushion07, cushion04, cushion09],
    featured: false,
    isBestseller: false,
    isNew: false,
    onSale: true,
    salePrice: 395,
    discountPercent: 14,
    shortDesc: 'Scalloped quatrefoil gold frame enclosing a layered ruby-centered medallion',
    description: 'Warm sandstone canvas creates an understated luxury backdrop for this ornate scalloped cartouche frame. Radiating ivory-and-gold petals meet a ruby crimson heart, giving heritage interiors a quiet, tactile centerpiece.',
    rating: 4.8,
    reviewCount: 23,
    tags: ['heritage', 'cartouche', 'sandstone', 'sale', 'gold'],
    care: 'Dry clean recommended',
    closure: 'Concealed YKK zipper',
    origin: 'Jaipur, Rajasthan',
    weight: 0.33,
    leadTime: 'In stock — ships in 2–4 business days',
  },
  {
    id: 'prod-008',
    designNumber: 'KKT-FL-003',
    name: 'Botanical Twin Lotus',
    category: 'floral-lotus',
    colorway: 'Ivory, Sage & Crimson',
    swatchHex: '#5D6B42',
    fabric: '100% Cotton Canvas Duck (300 GSM)',
    craft: ['Hand Embroidery', 'Thread Painting', 'Aari Work'],
    sizes: [
      { value: '16x16', label: '16" × 16"', cm: '40 × 40 cm', price: 430, stock: 60 },
      { value: '18x18', label: '18" × 18"', cm: '45 × 45 cm', price: 500, stock: 48 },
      { value: '20x20', label: '20" × 20"', cm: '50 × 50 cm', price: 570, stock: 34 },
      { value: '24x24', label: '24" × 24"', cm: '60 × 60 cm', price: 690, stock: 16 },
    ],
    moq: 10,
    stock: 158,
    image: cushion08,
    gallery: [cushion08, cushion01, cushion10],
    featured: true,
    isBestseller: false,
    isNew: true,
    onSale: false,
    salePrice: null,
    shortDesc: 'Balanced twin lotus blooms with sage green scrolls and warm gold foliage',
    description: 'Drawing directly from Mughal pietra dura botanical panels, this vertical composition pairs crimson and terracotta lotus blossoms with muted sage green leaves and golden stems on crisp ivory canvas.',
    rating: 4.9,
    reviewCount: 27,
    tags: ['floral', 'lotus', 'sage', 'botanical', 'new'],
    care: 'Dry clean recommended',
    closure: 'Concealed YKK zipper',
    origin: 'Jaipur, Rajasthan',
    weight: 0.32,
    leadTime: 'In stock — ships in 2–4 business days',
  },
  {
    id: 'prod-009',
    designNumber: 'KKT-HA-004',
    name: 'Golden Jaali Trellis',
    category: 'heritage-architecture',
    colorway: 'Ivory, Gold & Ruby',
    swatchHex: '#C8A951',
    fabric: '100% Cotton Canvas Duck (320 GSM)',
    craft: ['Hand Embroidery', 'Aari Work', 'Metallic Thread'],
    sizes: [
      { value: '16x16', label: '16" × 16"', cm: '40 × 40 cm', price: 390, stock: 80 },
      { value: '18x18', label: '18" × 18"', cm: '45 × 45 cm', price: 460, stock: 64 },
      { value: '20x20', label: '20" × 20"', cm: '50 × 50 cm', price: 530, stock: 42 },
      { value: '24x24', label: '24" × 24"', cm: '60 × 60 cm', price: 650, stock: 22 },
    ],
    moq: 10,
    stock: 208,
    image: cushion09,
    gallery: [cushion09, cushion07, cushion03],
    featured: false,
    isBestseller: true,
    isNew: false,
    onSale: false,
    salePrice: null,
    shortDesc: 'Rhythmic diamond jaali lattice anchored by ruby-hearted golden stars',
    description: 'Clean architectural geometry inspired by carved marble palace screens. Interlacing golden diamond lines meet embroidered floral stars dotted in deep ruby thread, making it effortless to layer beside bolder statement pillows.',
    rating: 4.7,
    reviewCount: 39,
    tags: ['heritage', 'jaali', 'trellis', 'geometric', 'bestseller'],
    care: 'Dry clean recommended',
    closure: 'Concealed YKK zipper',
    origin: 'Jaipur, Rajasthan',
    weight: 0.30,
    leadTime: 'In stock — ships in 2–4 business days',
  },
  {
    id: 'prod-010',
    designNumber: 'KKT-FL-004',
    name: 'Velvet Crimson Lotus',
    category: 'floral-lotus',
    colorway: 'Ivory, Maroon & Gold',
    swatchHex: '#6B1A2A',
    fabric: '100% Cotton Canvas Duck (320 GSM)',
    craft: ['Hand Embroidery', 'Thread Painting', 'Zardozi Work'],
    sizes: [
      { value: '16x16', label: '16" × 16"', cm: '40 × 40 cm', price: 470, stock: 48 },
      { value: '18x18', label: '18" × 18"', cm: '45 × 45 cm', price: 540, stock: 36 },
      { value: '20x20', label: '20" × 20"', cm: '50 × 50 cm', price: 610, stock: 26 },
      { value: '24x24', label: '24" × 24"', cm: '60 × 60 cm', price: 740, stock: 12 },
    ],
    moq: 10,
    stock: 122,
    image: cushion10,
    gallery: [cushion10, cushion01, cushion08],
    featured: false,
    isBestseller: false,
    isNew: true,
    onSale: true,
    salePrice: 410,
    discountPercent: 13,
    shortDesc: 'Dramatic deep maroon lotus bloom accented with golden veins and sweeping leaves',
    description: 'Our signature maroon hue rendered as a bold sculptural lotus blossom, intricately shaded with sunlit ivory highlights and encircled by sweeping gold-stitched botanical leaves. Tailored with gold piping throughout.',
    rating: 4.9,
    reviewCount: 21,
    tags: ['floral', 'lotus', 'maroon', 'sale', 'zardozi'],
    care: 'Dry clean recommended',
    closure: 'Concealed YKK zipper',
    origin: 'Jaipur, Rajasthan',
    weight: 0.33,
    leadTime: 'In stock — ships in 2–4 business days',
  },
];

export const BRAND_INFO = {
  name: 'Kesar Kreation Threads',
  tagline: 'Handcrafted Embroidered Cotton Canvas Cushion Covers',
  description: 'Preserving the legacy of Indian textile arts through exquisite hand embroidery on premium cotton canvas. Each piece tells a story of heritage, craftsmanship, and timeless beauty.',
  established: '2019',
  location: 'Jaipur, Rajasthan, India',
  email: 'orders@kesarkreationthreads.com',
  phone: '+91 98765 43210',
  whatsapp: '+91 98765 43210',
  address: 'C-42, Sitapura Industrial Area, Jaipur - 302022, Rajasthan, India',
  certifications: [
    'Handloom Mark Certified',
    'Craftmark Certified',
    'EPCH Member',
    'ISO 9001:2015 Certified',
  ],
  policies: {
    moq: 'Minimum Order Quantity: 10 units per design for wholesale pricing',
    leadTime: 'Ships in 2–4 business days (custom orders: 15–21 business days)',
    shipping: `Free shipping on orders above ${CURRENCY_SYMBOL}${FREE_SHIPPING_THRESHOLD.toLocaleString('en-IN')}`,
    returns: 'Quality issues addressed within 7 days of receipt.',
  },
};

// Pricing helpers
export const getMinSizePrice = (product) => {
  if (!product?.sizes?.length) return 0;
  return Math.min(...product.sizes.map(s => Number(s.price) || 0));
};

export const getMaxSizePrice = (product) => {
  if (!product?.sizes?.length) return 0;
  return Math.max(...product.sizes.map(s => Number(s.price) || 0));
};

export const getOriginalUnitPrice = (product, sizeValue) => {
  if (!product?.sizes?.length) return 0;
  const match = product.sizes.find(s => s.value === sizeValue);
  return Number(match?.price ?? getMinSizePrice(product)) || 0;
};

export const getEffectiveUnitPrice = (product, sizeValue) => {
  const basePrice = getOriginalUnitPrice(product, sizeValue);
  if (product?.onSale && product?.salePrice) {
    const minBase = getMinSizePrice(product);
    const ratio = minBase > 0 ? product.salePrice / minBase : 1;
    return Math.round(basePrice * ratio);
  }
  return basePrice;
};

export const formatPrice = (amount) => {
  const num = Number(amount) || 0;
  return `${CURRENCY_SYMBOL}${num.toLocaleString('en-IN')}`;
};

export const getCategoryLabel = (slug) => {
  const found = CATEGORIES.find(c => c.slug === slug);
  if (found) return found.name;
  return (slug || '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
};

// Query helpers
export const getProductById = (id) => PRODUCTS.find(p => p.id === id);

export const getProductsByCategory = (categorySlug) => PRODUCTS.filter(p => p.category === categorySlug);

export const getFeaturedProducts = () => PRODUCTS.filter(p => p.featured);

export const getNewProducts = () => PRODUCTS.filter(p => p.isNew);

export const getOnSaleProducts = () => PRODUCTS.filter(p => p.onSale);

export const getCategoryBySlug = (slug) => CATEGORIES.find(c => c.slug === slug);

export const searchProducts = (query, source = PRODUCTS) => {
  const q = (query || '').trim().toLowerCase();
  if (!q) return source;
  return source.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.designNumber.toLowerCase().includes(q) ||
    p.shortDesc.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    getCategoryLabel(p.category).toLowerCase().includes(q) ||
    p.craft.some(c => c.toLowerCase().includes(q)) ||
    p.tags.some(t => t.toLowerCase().includes(q)) ||
    p.colorway.toLowerCase().includes(q)
  );
};

export const filterProducts = ({
  category,
  search,
  minPrice,
  maxPrice,
  sizes,
  colors,
  crafts,
  inStock,
  featured,
  onSale,
  wishlistIds,
  sortBy,
} = {}) => {
  let filtered = [...PRODUCTS];

  if (category) {
    filtered = filtered.filter(p => p.category === category);
  }

  if (Array.isArray(wishlistIds)) {
    filtered = filtered.filter(p => wishlistIds.includes(p.id));
  }

  if (minPrice !== undefined && minPrice !== null && minPrice !== '') {
    filtered = filtered.filter(p => getEffectiveUnitPrice(p, p.sizes[0]?.value) >= Number(minPrice));
  }

  if (maxPrice !== undefined && maxPrice !== null && maxPrice !== '') {
    filtered = filtered.filter(p => getEffectiveUnitPrice(p, p.sizes[0]?.value) <= Number(maxPrice));
  }

  if (sizes && sizes.length > 0) {
    filtered = filtered.filter(p => p.sizes.some(s => sizes.includes(s.value)));
  }

  if (colors && colors.length > 0) {
    filtered = filtered.filter(p => colors.some(c => p.colorway.toLowerCase().includes(c.toLowerCase())));
  }

  if (crafts && crafts.length > 0) {
    filtered = filtered.filter(p => p.craft.some(c => crafts.some(craft => c.toLowerCase().includes(craft.toLowerCase()))));
  }

  if (inStock) {
    filtered = filtered.filter(p => p.stock > 0);
  }

  if (featured) {
    filtered = filtered.filter(p => p.featured);
  }

  if (onSale) {
    filtered = filtered.filter(p => p.onSale);
  }

  if (search) {
    filtered = searchProducts(search, filtered);
  }

  switch (sortBy) {
    case 'price-asc':
      filtered.sort((a, b) => getEffectiveUnitPrice(a, a.sizes[0]?.value) - getEffectiveUnitPrice(b, b.sizes[0]?.value));
      break;
    case 'price-desc':
      filtered.sort((a, b) => getEffectiveUnitPrice(b, b.sizes[0]?.value) - getEffectiveUnitPrice(a, a.sizes[0]?.value));
      break;
    case 'name-asc':
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'name-desc':
      filtered.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case 'newest':
      filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.rating - a.rating);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
    case 'popular':
      filtered.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
    default:
      filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
  }

  return filtered;
};

export const getAllCrafts = () => {
  const crafts = new Set();
  PRODUCTS.forEach(p => p.craft.forEach(c => crafts.add(c)));
  return Array.from(crafts).sort();
};

export const getAllColors = () => {
  const colors = new Set();
  PRODUCTS.forEach(p => colors.add(p.colorway));
  return Array.from(colors).sort();
};

export const getAllSizes = () => {
  const sizes = new Set();
  PRODUCTS.forEach(p => p.sizes.forEach(s => sizes.add(s.value)));
  return Array.from(sizes).sort();
};

export const getPriceRange = () => {
  const prices = PRODUCTS.flatMap(p => p.sizes.map(s => getEffectiveUnitPrice(p, s.value)));
  return { min: Math.min(...prices), max: Math.max(...prices) };
};
