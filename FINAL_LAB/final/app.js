
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const Product = require("./models/Product");

dotenv.config();

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Temporary default values for EJS partials
app.use((req, res, next) => {
    res.locals.cartCount = 0;
    res.locals.flash = {
        success: [],
        error: []
    };
    next();
});

// Static files
app.use(express.static(path.join(__dirname, "public")));

// EJS setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// HOME PAGE
app.get("/", async (req, res, next) => {
    try {
        const products = await Product.find();
        res.render("index", { products });
    } catch (error) {
        next(error);
    }
});

// SINGLE PRODUCT PAGE
app.get("/products/:id", async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(404).render("404");
        }

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).render("404");
        }

        res.render("product", { product });

    } catch (error) {
        next(error);
    }
});

// CATCH-ALL 404
app.use((req, res) => {
    res.status(404).render("404");
});

// ERROR HANDLING MIDDLEWARE
app.use((error, req, res, next) => {
    console.error("Server Error:", error);

    res.status(500).render("500");
});

// MONGODB CONNECTION
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Connected to MongoDB");

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB connection failed:", error.message);
        process.exit(1);
    });
