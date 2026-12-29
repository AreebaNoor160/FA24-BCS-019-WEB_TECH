
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

const Product = require("./models/Product");
const session = require("express-session");
const flash = require("connect-flash");
const cartRoutes = require("./routes/cart");

dotenv.config();

const app = express();


// BASIC MIDDLEWARE
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


// SESSION CONFIGURATION
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 60 * 60 * 1000
    }
}));


// FLASH MESSAGES
app.use(flash());


// REQUEST LOGGER MIDDLEWARE
app.use((req, res, next) => {

    const start = Date.now();

    res.on("finish", () => {

        const duration = Date.now() - start;

        console.log(
            `${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`
        );

    });

    next();
});


// CUSTOM CART AND FLASH MIDDLEWARE
app.use((req, res, next) => {

    const cart = req.session.cart || [];

    res.locals.cartCount = cart.reduce(
        (total, item) => total + item.qty,
        0
    );

    res.locals.flash = {
        success: req.flash("success"),
        error: req.flash("error")
    };

    next();
});


// STATIC FILES
app.use(express.static(path.join(__dirname, "public")));


// EJS SETUP
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


// CART ROUTES
app.use("/cart", cartRoutes);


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


// CATCH-ALL 404 HANDLER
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
