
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

        const ids = cart.map(item => item.productId);

        const products = await Product.find({
            _id: { $in: ids }
        });

        // Check deleted products
        const existingIds = products.map(
            p => p._id.toString()
        );

        const deletedProduct = cart.some(
            item => !existingIds.includes(item.productId)
        );

        if (deletedProduct) {
            req.flash(
                "error",
                "Some deleted products were removed from your cart"
            );
        }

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

        // Update session cart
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


// UPDATE QUANTITY
router.post("/update/:id", async (req, res, next) => {
    try {
        const qty = Number(req.body.qty);

        if (!req.session.cart) {
            req.session.cart = [];
        }

        const index = req.session.cart.findIndex(
            item => item.productId === req.params.id
        );

        if (index === -1) {
            req.flash("error", "Product not found in cart");
            return res.redirect("/cart");
        }

        // Quantity 0 or less removes product
        if (qty <= 0) {
            req.session.cart.splice(index, 1);
            req.flash("success", "Product removed from cart");
            return res.redirect("/cart");
        }

        if (!Number.isInteger(qty)) {
            req.flash("error", "Invalid quantity");
            return res.redirect("/cart");
        }

        const product = await Product.findById(req.params.id);

        if (!product) {
            req.session.cart.splice(index, 1);
            req.flash("error", "Deleted product removed from cart");
            return res.redirect("/cart");
        }

        const limit = Math.min(Q, product.stock);

        if (qty > limit) {
            req.flash("error", `Maximum quantity allowed is ${limit}`);
            return res.redirect("/cart");
        }

        if (product.stock <= 0) {
            req.flash("error", "Product is out of stock");
            return res.redirect("/cart");
        }

        req.session.cart[index].qty = qty;

        req.flash("success", "Cart quantity updated");
        res.redirect("/cart");

    } catch (error) {
        next(error);
    }
});


// REMOVE PRODUCT
router.post("/remove/:id", (req, res) => {

    if (!req.session.cart) {
        req.session.cart = [];
    }

    req.session.cart = req.session.cart.filter(
        item => item.productId !== req.params.id
    );

    req.flash("success", "Product removed from cart");

    res.redirect("/cart");
});


// CLEAR CART
router.post("/clear", (req, res) => {

    req.session.cart = [];

    req.flash("success", "Cart cleared successfully");

    res.redirect("/cart");
});

module.exports = router;
