
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const Product = require("./models/Product");

const importProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const filePath = path.join(__dirname, "../products.json");

        const products = JSON.parse(
            fs.readFileSync(filePath, "utf-8")
        );

        await Product.deleteMany({});
        await Product.insertMany(products);

        console.log("Products imported successfully!");

        await mongoose.disconnect();

    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
};

importProducts();
