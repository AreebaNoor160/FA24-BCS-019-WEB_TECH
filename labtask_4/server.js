const express = require("express");
const app = express();
const PORT = 3000;

// Use EJS for the views folder
app.set("view engine", "ejs");
app.set("views", "views");

// Serve style.css and images from public/
app.use(express.static("public"));

// Hardcoded products (at least 5)
const products = [
    { id: 1, name: "Personalized Family Tree", category: "art", price: 86, image: "images/art1.webp" },
    { id: 2, name: "Custom Pet Keychain", category: "art", price: 220, image: "images/art2.webp" },
    { id: 3, name: "Custom Mini Pet", category: "art", price: 48, image: "images/art3.webp" },
    { id: 4, name: "Resin Earrings", category: "jewelry", price: 60, image: "images/j1.jpg" },
    { id: 5, name: "Custom Name Necklace", category: "jewelry", price: 90, image: "images/j2.avif" },
    { id: 6, name: "Charm Bracelet", category: "jewelry", price: 200, image: "images/j3.avif" }
];

// The required API endpoint
app.get("/api/products", (req, res) => {
    res.status(200).json(products);
});

// Serves the page that calls the API
app.get("/", (req, res) => {
    res.render("index");
});

app.listen(PORT, () => {
    console.log("Server running on http://localhost:" + PORT);
});