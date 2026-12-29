
const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

const Q = 7;

// ADD TO CART
router.post("/add/:id", async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            req.flash("error", "Product not found");
            return res.redirect(req.get("referer") || "/");
        }

        if (product.stock <= 0) {
            req.flash("error", "Product is out of stock");
            return res.redirect(req.get("referer") || "/");
        }

        const qty = Number(req.body.qty) || 1;

        if (!Number.isInteger(qty) || qty < 1) {
            req.flash("error", "Invalid quantity");
            return res.redirect(req.get("referer") || "/");
        }

        if (!req.session.cart) {
            req.session.cart = [];
        }

        const existingItem = req.session.cart.find(
            item => item.productId === product._id.toString()
        );

        const currentQty = existingItem ? existingItem.qty : 0;
        const newQty = currentQty + qty;
        const limit = Math.min(Q, product.stock);

        if (newQty > limit) {
            req.flash("error", `Maximum allowed quantity is ${limit}`);
            return res.redirect(req.get("referer") || "/");
        }

        if (existingItem) {
            existingItem.qty = newQty;
        } else {
            req.session.cart.push({
                productId: product._id.toString(),
                qty: qty
            });
        }

        req.flash("success", `${product.name} added to cart`);

        res.redirect(req.get("referer") || "/");

    } catch (error) {
        next(error);
    }
});

module.exports = router;
