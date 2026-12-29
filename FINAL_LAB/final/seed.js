
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

const products = [

    // ART COLLECTION
    {
        name: "Personalized Family Tree",
        price: 2500,
        category: "Art Collection",
        image: "art2.webp",
        description: "Beautiful personalized family tree artwork, perfect for home decoration.",
        stock: 10
    },
    {
        name: "Custom Pet Keychain",
        price: 1200,
        category: "Art Collection",
        image: "art3.webp",
        description: "Customized handmade pet keychain, a perfect gift for pet lovers.",
        stock: 8
    },
    {
        name: "Handmade Mini Pet Sculpture",
        price: 1800,
        category: "Art Collection",
        image: "b1.webp",
        description: "A beautiful handmade mini pet sculpture.",
        stock: 12
    },
    {
        name: "Decorative Handmade Artwork",
        price: 2200,
        category: "Art Collection",
        image: "b2.webp",
        description: "Unique decorative artwork for your home.",
        stock: 7
    },

    // JEWELRY
    {
        name: "Resin Earrings",
        price: 900,
        category: "Jewelry",
        image: "j1.jpg",
        description: "Elegant handmade resin earrings for everyday wear.",
        stock: 15
    },
    {
        name: "Custom Name Necklace",
        price: 1500,
        category: "Jewelry",
        image: "j2.avif",
        description: "Personalized name necklace with a beautiful design.",
        stock: 10
    },
    {
        name: "Charm Bracelet",
        price: 1300,
        category: "Jewelry",
        image: "j3.avif",
        description: "Stylish handmade charm bracelet.",
        stock: 9
    },
    {
        name: "Handmade Jewelry Gift",
        price: 1100,
        category: "Jewelry",
        image: "art2.webp",
        description: "A unique handmade jewelry gift.",
        stock: 6
    },

    // BOOKS
    {
        name: "Kids Colouring Book",
        price: 700,
        category: "Books",
        image: "b4.webp",
        description: "Creative colouring book for children.",
        stock: 20
    },
    {
        name: "3D Ghost Printed Book",
        price: 1600,
        category: "Books",
        image: "b2.webp",
        description: "Interesting 3D printed book with creative illustrations.",
        stock: 10
    },
    {
        name: "Handmade Journal",
        price: 1000,
        category: "Books",
        image: "b3.webp",
        description: "Beautiful handmade journal for writing and notes.",
        stock: 14
    },
    {
        name: "Creative Art Notebook",
        price: 850,
        category: "Books",
        image: "b1.webp",
        description: "Creative notebook for drawing and writing.",
        stock: 11
    }

];

async function seedDatabase() {

    try {

        await mongoose.connect(process.env.MONGO_URI);

        console.log("Connected to MongoDB");

        await Product.deleteMany({});
        await Product.collection.dropIndex("id_1").catch(() => {});

        await Product.insertMany(products);

        console.log("12 products inserted successfully!");

        await mongoose.disconnect();

    } catch (error) {

        console.log("Seeding failed:", error.message);

        await mongoose.disconnect();

        process.exit(1);
    }
}

seedDatabase();
