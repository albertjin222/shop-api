import { connectDatabase, disconnectDatabase } from "../db/connect.js";
import { Product } from "../models/Product.js";

const sampleProducts = [
  {
    name: "Wireless Bluetooth Headphones",
    description:
      "Over-ear headphones with active noise cancellation, 30-hour battery life, and premium sound quality.",
    price: 149.99,
    stock: 50,
    category: "Electronics",
    imageUrl: "https://example.com/images/headphones.jpg",
  },
  {
    name: "Mechanical Keyboard",
    description:
      "Compact 75% layout mechanical keyboard with hot-swappable switches and RGB backlighting.",
    price: 89.99,
    stock: 35,
    category: "Electronics",
    imageUrl: "https://example.com/images/keyboard.jpg",
  },
  {
    name: "Organic Cotton T-Shirt",
    description:
      "Soft, breathable organic cotton t-shirt available in multiple colors. Unisex fit.",
    price: 24.99,
    stock: 120,
    category: "Apparel",
    imageUrl: "https://example.com/images/tshirt.jpg",
  },
  {
    name: "Stainless Steel Water Bottle",
    description:
      "Double-wall insulated 32oz bottle keeps drinks cold for 24 hours or hot for 12 hours.",
    price: 34.99,
    stock: 80,
    category: "Accessories",
    imageUrl: "https://example.com/images/bottle.jpg",
  },
  {
    name: "Leather Wallet",
    description:
      "Handcrafted full-grain leather bifold wallet with RFID blocking and 8 card slots.",
    price: 59.99,
    stock: 45,
    category: "Accessories",
    imageUrl: "https://example.com/images/wallet.jpg",
  },
  {
    name: "Running Shoes",
    description:
      "Lightweight performance running shoes with responsive cushioning and breathable mesh upper.",
    price: 119.99,
    stock: 60,
    category: "Footwear",
    imageUrl: "https://example.com/images/shoes.jpg",
  },
  {
    name: "Coffee Maker",
    description:
      "Programmable drip coffee maker with thermal carafe, brew strength control, and auto shut-off.",
    price: 79.99,
    stock: 25,
    category: "Home",
    imageUrl: "https://example.com/images/coffee-maker.jpg",
  },
  {
    name: "Yoga Mat",
    description:
      "Non-slip eco-friendly yoga mat with alignment lines. 6mm thickness for joint support.",
    price: 39.99,
    stock: 70,
    category: "Fitness",
    imageUrl: "https://example.com/images/yoga-mat.jpg",
  },
];

async function seed(): Promise<void> {
  try {
    await connectDatabase();

    const existingCount = await Product.countDocuments();
    if (existingCount > 0) {
      console.log(`Database already has ${existingCount} products. Clearing products...`);
      await Product.deleteMany({});
    }

    const products = await Product.insertMany(sampleProducts);
    console.log(`Seeded ${products.length} products successfully.`);

    products.forEach((product) => {
      console.log(`  - ${product.name} ($${product.price.toFixed(2)})`);
    });
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  } finally {
    await disconnectDatabase();
  }
}

seed();
