const express = require("express");
const app = express();
const PORT = 3000;


app.set("view engine", "ejs");
app.set("views", "views");


app.use(express.static("public"));

const products = [
    { id: 1, name: "Personalized Family Tree", category: "art", price: 86, image: "images/art1.webp" },
    { id: 2, name: "Custom Pet Keychain", category: "art", price: 220, image: "images/art2.webp" },
    { id: 3, name: "Custom Mini Pet", category: "art", price: 48, image: "images/art3.webp" },
    { id: 4, name: "Resin Earrings", category: "jewelry", price: 60, image: "images/j1.jpg" },
    { id: 5, name: "Custom Name Necklace", category: "jewelry", price: 90, image: "images/j2.avif" },
    { id: 6, name: "Charm Bracelet", category: "jewelry", price: 200, image: "images/j3.avif" }
];


app.get("/api/products", (req, res) => {
    res.status(200).json(products);
});

app.get("/", (req, res) => {
    res.render("index");
});

app.use((req, res) => {
    res.status(404).send("404 - Page Not Found");
});

app.use((err, req, res, next) => {
    console.log(err.message);

    res.status(500).send("Something went wrong! Unable to load page.");
});

app.listen(PORT, () => {
    console.log("Server running on http://localhost:" + PORT);
});