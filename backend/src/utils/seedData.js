import Product from '../models/Product.js';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const products = [
  {
    name: 'Taj Mahal Heritage',
    designCode: 'KKT-TMH-001',
    description: 'Exquisite hand-embroidered cushion cover featuring the iconic Taj Mahal silhouette in golden threadwork on deep maroon cotton canvas. Each piece showcases the monument\'s intricate architectural details through traditional zardozi and pearl embellishments. A true masterpiece of Indian craftsmanship.',
    fabric: 'Cotton Canvas Duck',
    sizes: [
      { size: '16x16', dimensions: { inches: '16 x 16 in', cm: '40 x 40 cm' }, stock: 50 },
      { size: '18x18', dimensions: { inches: '18 x 18 in', cm: '45 x 45 cm' }, stock: 45 },
      { size: '20x20', dimensions: { inches: '20 x 20 in', cm: '50 x 50 cm' }, stock: 40 }
    ],
    moq: 10,
    price: 45.00,
    currency: 'GBP',
    images: [
      { url: '/images/products/taj-mahal-heritage-main.jpg', alt: 'Taj Mahal Heritage cushion cover - front view', isPrimary: true },
      { url: '/images/products/taj-mahal-heritage-detail.jpg', alt: 'Taj Mahal Heritage - embroidery detail', isPrimary: false },
      { url: '/images/products/taj-mahal-heritage-back.jpg', alt: 'Taj Mahal Heritage - back view', isPrimary: false }
    ],
    category: 'Heritage',
    craftTechniques: ['Zardozi', 'Pearl Work', 'Hand Embroidery', 'Thread Work'],
    tags: ['taj mahal', 'heritage', 'monument', 'gold embroidery', 'maroon'],
    isActive: true,
    isFeatured: true,
    weight: 0.35,
    customizationOptions: { customColors: true, customPrints: true, privateLabel: true }
  },
  {
    name: 'Twin Peacock Elegance',
    designCode: 'KKT-TPE-002',
    description: 'Magnificent twin peacocks facing each other in a dance of elegance, rendered in vibrant blues, greens, and gold threadwork. The peacock feathers feature intricate beadwork and pearl accents that catch the light beautifully. Symbolizing grace and royalty in Indian tradition.',
    fabric: 'Cotton Canvas Duck',
    sizes: [
      { size: '16x16', dimensions: { inches: '16 x 16 in', cm: '40 x 40 cm' }, stock: 60 },
      { size: '18x18', dimensions: { inches: '18 x 18 in', cm: '45 x 45 cm' }, stock: 55 },
      { size: '20x20', dimensions: { inches: '20 x 20 in', cm: '50 x 50 cm' }, stock: 50 }
    ],
    moq: 10,
    price: 42.00,
    currency: 'GBP',
    images: [
      { url: '/images/products/twin-peacock-elegance-main.jpg', alt: 'Twin Peacock Elegance cushion cover - front view', isPrimary: true },
      { url: '/images/products/twin-peacock-elegance-detail.jpg', alt: 'Twin Peacock Elegance - feather detail', isPrimary: false },
      { url: '/images/products/twin-peacock-elegance-back.jpg', alt: 'Twin Peacock Elegance - back view', isPrimary: false }
    ],
    category: 'Peacock',
    craftTechniques: ['Hand Embroidery', 'Beadwork', 'Pearl Work', 'Thread Work'],
    tags: ['peacock', 'twin', 'bird', 'feather', 'blue', 'gold', 'elegance'],
    isActive: true,
    isFeatured: true,
    weight: 0.33,
    customizationOptions: { customColors: true, customPrints: true, privateLabel: true }
  },
  {
    name: 'Lotus Garden',
    designCode: 'KKT-LGD-003',
    description: 'Serene lotus pond scene with blooming flowers, lily pads, and delicate dragonflies. Hand-embroidered in soft pinks, whites, and greens with pearl centers on each lotus. The peaceful garden motif brings tranquility to any space.',
    fabric: 'Cotton Canvas Duck',
    sizes: [
      { size: '16x16', dimensions: { inches: '16 x 16 in', cm: '40 x 40 cm' }, stock: 45 },
      { size: '18x18', dimensions: { inches: '18 x 18 in', cm: '45 x 45 cm' }, stock: 40 },
      { size: '20x20', dimensions: { inches: '20 x 20 in', cm: '50 x 50 cm' }, stock: 35 }
    ],
    moq: 10,
    price: 38.00,
    currency: 'GBP',
    images: [
      { url: '/images/products/lotus-garden-main.jpg', alt: 'Lotus Garden cushion cover - front view', isPrimary: true },
      { url: '/images/products/lotus-garden-detail.jpg', alt: 'Lotus Garden - lotus detail', isPrimary: false },
      { url: '/images/products/lotus-garden-back.jpg', alt: 'Lotus Garden - back view', isPrimary: false }
    ],
    category: 'Floral',
    craftTechniques: ['Hand Embroidery', 'Pearl Work', 'Thread Work', 'Beadwork'],
    tags: ['lotus', 'garden', 'floral', 'pink', 'pearl', 'serene'],
    isActive: true,
    isFeatured: true,
    weight: 0.32,
    customizationOptions: { customColors: true, customPrints: true, privateLabel: true }
  },
  {
    name: 'Royal Elephant Medallion',
    designCode: 'KKT-REM-004',
    description: 'Regal elephant centerpiece in a traditional medallion frame, adorned with golden howdah and intricate jali patterns. The elephant features detailed beadwork on its trappings and pearl accents. A symbol of strength, wisdom, and good fortune.',
    fabric: 'Cotton Canvas Duck',
    sizes: [
      { size: '16x16', dimensions: { inches: '16 x 16 in', cm: '40 x 40 cm' }, stock: 55 },
      { size: '18x18', dimensions: { inches: '18 x 18 in', cm: '45 x 45 cm' }, stock: 50 },
      { size: '20x20', dimensions: { inches: '20 x 20 in', cm: '50 x 50 cm' }, stock: 45 }
    ],
    moq: 10,
    price: 44.00,
    currency: 'GBP',
    images: [
      { url: '/images/products/royal-elephant-medallion-main.jpg', alt: 'Royal Elephant Medallion cushion cover - front view', isPrimary: true },
      { url: '/images/products/royal-elephant-medallion-detail.jpg', alt: 'Royal Elephant Medallion - elephant detail', isPrimary: false },
      { url: '/images/products/royal-elephant-medallion-back.jpg', alt: 'Royal Elephant Medallion - back view', isPrimary: false }
    ],
    category: 'Elephant',
    craftTechniques: ['Zardozi', 'Beadwork', 'Pearl Work', 'Hand Embroidery', 'Thread Work'],
    tags: ['elephant', 'royal', 'medallion', 'gold', 'traditional', 'fortune'],
    isActive: true,
    isFeatured: true,
    weight: 0.36,
    customizationOptions: { customColors: true, customPrints: true, privateLabel: true }
  },
  {
    name: 'Golden Eagle Crest',
    designCode: 'KKT-GEC-005',
    description: 'Majestic golden eagle with wings spread wide, rendered in shimmering gold zardozi on cream canvas. The eagle\'s feathers feature layered threadwork creating depth and movement. Pearl accents highlight the eyes and talons. A powerful symbol of vision and freedom.',
    fabric: 'Cotton Canvas Duck',
    sizes: [
      { size: '16x16', dimensions: { inches: '16 x 16 in', cm: '40 x 40 cm' }, stock: 40 },
      { size: '18x18', dimensions: { inches: '18 x 18 in', cm: '45 x 45 cm' }, stock: 35 },
      { size: '20x20', dimensions: { inches: '20 x 20 in', cm: '50 x 50 cm' }, stock: 30 }
    ],
    moq: 10,
    price: 48.00,
    currency: 'GBP',
    images: [
      { url: '/images/products/golden-eagle-crest-main.jpg', alt: 'Golden Eagle Crest cushion cover - front view', isPrimary: true },
      { url: '/images/products/golden-eagle-crest-detail.jpg', alt: 'Golden Eagle Crest - feather detail', isPrimary: false },
      { url: '/images/products/golden-eagle-crest-back.jpg', alt: 'Golden Eagle Crest - back view', isPrimary: false }
    ],
    category: 'Animal',
    craftTechniques: ['Zardozi', 'Pearl Work', 'Hand Embroidery', 'Thread Work'],
    tags: ['eagle', 'gold', 'crest', 'bird', 'majestic', 'zardozi'],
    isActive: true,
    isFeatured: false,
    weight: 0.34,
    customizationOptions: { customColors: true, customPrints: true, privateLabel: true }
  },
  {
    name: 'Pearl Floral Elegance',
    designCode: 'KKT-PFE-006',
    description: 'Delicate floral vine pattern with each bloom centered by a lustrous pearl. The cream-on-cream tone-on-tone embroidery creates subtle sophistication. Perfect for elegant interiors seeking understated luxury with tactile pearl details.',
    fabric: 'Cotton Canvas Duck',
    sizes: [
      { size: '16x16', dimensions: { inches: '16 x 16 in', cm: '40 x 40 cm' }, stock: 65 },
      { size: '18x18', dimensions: { inches: '18 x 18 in', cm: '45 x 45 cm' }, stock: 60 },
      { size: '20x20', dimensions: { inches: '20 x 20 in', cm: '50 x 50 cm' }, stock: 55 }
    ],
    moq: 10,
    price: 36.00,
    currency: 'GBP',
    images: [
      { url: '/images/products/pearl-floral-elegance-main.jpg', alt: 'Pearl Floral Elegance cushion cover - front view', isPrimary: true },
      { url: '/images/products/pearl-floral-elegance-detail.jpg', alt: 'Pearl Floral Elegance - pearl detail', isPrimary: false },
      { url: '/images/products/pearl-floral-elegance-back.jpg', alt: 'Pearl Floral Elegance - back view', isPrimary: false }
    ],
    category: 'Floral',
    craftTechniques: ['Pearl Work', 'Hand Embroidery', 'Thread Work'],
    tags: ['floral', 'pearl', 'elegance', 'cream', 'vine', 'sophisticated'],
    isActive: true,
    isFeatured: true,
    weight: 0.31,
    customizationOptions: { customColors: true, customPrints: true, privateLabel: true }
  },
  {
    name: 'Traditional Lotus Motif',
    designCode: 'KKT-TLM-007',
    description: 'Classic repeating lotus motif in traditional Indian textile style. Symmetrical arrangement with geometric borders featuring mirror work accents. Deep maroon base with gold and ivory threadwork - timeless design that honors centuries of craft tradition.',
    fabric: 'Cotton Canvas Duck',
    sizes: [
      { size: '16x16', dimensions: { inches: '16 x 16 in', cm: '40 x 40 cm' }, stock: 50 },
      { size: '18x18', dimensions: { inches: '18 x 18 in', cm: '45 x 45 cm' }, stock: 45 },
      { size: '20x20', dimensions: { inches: '20 x 20 in', cm: '50 x 50 cm' }, stock: 40 }
    ],
    moq: 10,
    price: 35.00,
    currency: 'GBP',
    images: [
      { url: '/images/products/traditional-lotus-motif-main.jpg', alt: 'Traditional Lotus Motif cushion cover - front view', isPrimary: true },
      { url: '/images/products/traditional-lotus-motif-detail.jpg', alt: 'Traditional Lotus Motif - pattern detail', isPrimary: false },
      { url: '/images/products/traditional-lotus-motif-back.jpg', alt: 'Traditional Lotus Motif - back view', isPrimary: false }
    ],
    category: 'Traditional',
    craftTechniques: ['Hand Embroidery', 'Mirror Work', 'Thread Work', 'Zardozi'],
    tags: ['lotus', 'traditional', 'motif', 'mirror work', 'geometric', 'maroon'],
    isActive: true,
    isFeatured: false,
    weight: 0.33,
    customizationOptions: { customColors: true, customPrints: true, privateLabel: true }
  },
  {
    name: 'Blue-Gold Infinity Set',
    designCode: 'KKT-BGI-008',
    description: 'Mesmerizing infinity knot pattern in deep blue and gold - the eternal knot symbolizing infinite wisdom and compassion. Each intersection features tiny pearl accents. Modern geometric aesthetic rooted in ancient symbolism.',
    fabric: 'Cotton Canvas Duck',
    sizes: [
      { size: '16x16', dimensions: { inches: '16 x 16 in', cm: '40 x 40 cm' }, stock: 45 },
      { size: '18x18', dimensions: { inches: '18 x 18 in', cm: '45 x 45 cm' }, stock: 40 },
      { size: '20x20', dimensions: { inches: '20 x 20 in', cm: '50 x 50 cm' }, stock: 35 }
    ],
    moq: 10,
    price: 40.00,
    currency: 'GBP',
    images: [
      { url: '/images/products/blue-gold-infinity-main.jpg', alt: 'Blue-Gold Infinity Set cushion cover - front view', isPrimary: true },
      { url: '/images/products/blue-gold-infinity-detail.jpg', alt: 'Blue-Gold Infinity Set - knot detail', isPrimary: false },
      { url: '/images/products/blue-gold-infinity-back.jpg', alt: 'Blue-Gold Infinity Set - back view', isPrimary: false }
    ],
    category: 'Geometric',
    craftTechniques: ['Hand Embroidery', 'Pearl Work', 'Thread Work', 'Zardozi'],
    tags: ['infinity', 'knot', 'blue', 'gold', 'geometric', 'symbolic', 'eternal'],
    isActive: true,
    isFeatured: false,
    weight: 0.32,
    customizationOptions: { customColors: true, customPrints: true, privateLabel: true }
  },
  {
    name: 'Royal Camel Motif',
    designCode: 'KKT-RCM-009',
    description: 'Graceful camel caravan traversing sand dunes under a starlit sky. The camels feature detailed beadwork on their ornamental trappings. Golden stars and a pearl moon illuminate the scene. Celebrates the desert heritage of Rajasthan.',
    fabric: 'Cotton Canvas Duck',
    sizes: [
      { size: '16x16', dimensions: { inches: '16 x 16 in', cm: '40 x 40 cm' }, stock: 40 },
      { size: '18x18', dimensions: { inches: '18 x 18 in', cm: '45 x 45 cm' }, stock: 35 },
      { size: '20x20', dimensions: { inches: '20 x 20 in', cm: '50 x 50 cm' }, stock: 30 }
    ],
    moq: 10,
    price: 42.00,
    currency: 'GBP',
    images: [
      { url: '/images/products/royal-camel-motif-main.jpg', alt: 'Royal Camel Motif cushion cover - front view', isPrimary: true },
      { url: '/images/products/royal-camel-motif-detail.jpg', alt: 'Royal Camel Motif - camel detail', isPrimary: false },
      { url: '/images/products/royal-camel-motif-back.jpg', alt: 'Royal Camel Motif - back view', isPrimary: false }
    ],
    category: 'Camel',
    craftTechniques: ['Hand Embroidery', 'Beadwork', 'Pearl Work', 'Thread Work'],
    tags: ['camel', 'caravan', 'desert', 'rajasthan', 'star', 'moon', 'beadwork'],
    isActive: true,
    isFeatured: false,
    weight: 0.34,
    customizationOptions: { customColors: true, customPrints: true, privateLabel: true }
  },
  {
    name: 'Royal Elephant Handwork',
    designCode: 'KKT-REH-010',
    description: 'Intricate all-over elephant motif pattern showcasing the finest hand embroidery techniques. Each elephant unique in its trappings - some with howdahs, others with floral garlands. Dense zardozi and beadwork create a richly textured surface of exceptional quality.',
    fabric: 'Cotton Canvas Duck',
    sizes: [
      { size: '16x16', dimensions: { inches: '16 x 16 in', cm: '40 x 40 cm' }, stock: 35 },
      { size: '18x18', dimensions: { inches: '18 x 18 in', cm: '45 x 45 cm' }, stock: 30 },
      { size: '20x20', dimensions: { inches: '20 x 20 in', cm: '50 x 50 cm' }, stock: 25 }
    ],
    moq: 10,
    price: 52.00,
    currency: 'GBP',
    images: [
      { url: '/images/products/royal-elephant-handwork-main.jpg', alt: 'Royal Elephant Handwork cushion cover - front view', isPrimary: true },
      { url: '/images/products/royal-elephant-handwork-detail.jpg', alt: 'Royal Elephant Handwork - embroidery detail', isPrimary: false },
      { url: '/images/products/royal-elephant-handwork-back.jpg', alt: 'Royal Elephant Handwork - back view', isPrimary: false }
    ],
    category: 'Elephant',
    craftTechniques: ['Zardozi', 'Beadwork', 'Hand Embroidery', 'Thread Work', 'Pearl Work'],
    tags: ['elephant', 'handwork', 'allover', 'dense', 'zardozi', 'premium', 'luxury'],
    isActive: true,
    isFeatured: true,
    weight: 0.38,
    customizationOptions: { customColors: true, customPrints: true, privateLabel: true }
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/kesar-kreation');
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    console.log('Cleared existing products');

    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products`);

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();