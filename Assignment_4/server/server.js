const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
const productRoutes = require("./routes/productRoutes");

app.use("/api/products", productRoutes);
const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);
connectDB();

app.get("/", (req, res) => {
    res.send("Assignment 4 Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
