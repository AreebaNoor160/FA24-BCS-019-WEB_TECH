
const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

const Q = 7;
const T = 1900;

// ADD TO CART
router.post("/add/:id", async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product || product.stock <= 0) {
            req.flash("error", "Product unavailable or out of stock");
            return res.redirect(req.get("referer") || "/");
        }

        const qty = Number(req.body.qty) || 1;

        if (!Number.isInteger(qty) || qty < 1) {
            req.flash("error", "Invalid quantity");
            return res.redirect(req.get("referer") || "/");
        }

        if (!req.session.cart) req.session.cart = [];

        const existing = req.session.cart.find(
            item => item.productId === product._id.toString()
        );

        const newQty = (existing ? existing.qty : 0) + qty;
        const limit = Math.min(Q, product.stock);

        if (newQty > limit) {
            req.flash("error", `Maximum quantity allowed is ${limit}`);
            return res.redirect(req.get("referer") || "/");
        }

        if (existing) {
            existing.qty = newQty;
        } else {
            req.session.cart.push({
                productId: product._id.toString(),
                qty
            });
        }

        req.flash("success", `${product.name} added to cart`);
        res.redirect(req.get("referer") || "/");

    } catch (error) {
        next(error);
    }
});

// CART PAGE
router.get("/", async (req, res, next) => {
    try {
        const cart = req.session.cart || [];

        if (cart.length === 0) {
            return res.render("cart", {
                items: [],
                subtotal: 0,
                shipping: 0,
                grandTotal: 0,
                remaining: T
            });
        }

        const ids = cart.map(item => item.productId);

        const products = await Product.find({
            _id: { $in: ids }
        });

        const items = cart.map(item => {
            const product = products.find(
                p => p._id.toString() === item.productId
            );

            if (!product) return null;

            return {
                product,
                qty: item.qty,
                lineTotal: product.price * item.qty
            };
        }).filter(item => item !== null);

        req.session.cart = items.map(item => ({
            productId: item.product._id.toString(),
            qty: item.qty
        }));

        const subtotal = items.reduce(
            (total, item) => total + item.lineTotal, 0
        );

        const shipping = subtotal >= T ? 0 : 200;
        const grandTotal = subtotal + shipping;
        const remaining = Math.max(0, T - subtotal);

        res.render("cart", {
            items,
            subtotal,
            shipping,
            grandTotal,
            remaining
        });

    } catch (error) {
        next(error);
    }
});

module.exports = router;
