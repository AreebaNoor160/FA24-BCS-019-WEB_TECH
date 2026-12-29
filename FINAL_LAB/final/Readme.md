# Etsy E-Commerce Website

## Student Information

- **Name:** Areeba Noor
- **Registration Number:** FA24-BCS-019
- **Roll Number (N):** 19
- **P (Maximum Products):** 12
- **Q (Maximum Quantity per Product):** 7
- **T (Free Shipping Threshold):** Rs. 1900

## Project Description

This project is an Etsy-inspired e-commerce website developed using Node.js, Express.js, EJS, and MongoDB. It allows users to browse products, view product details, add products to their shopping cart, update quantities, remove products, and clear the cart.

The website uses the existing Etsy-inspired design and styling from the previous assignment.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- EJS
- HTML
- CSS
- JavaScript
- Express Session
- Connect Flash
- Dotenv

## Project Features

1. Express server setup with EJS view engine.
2. Reusable header and footer partials.
3. MongoDB database connection using Mongoose.
4. Product model and database seeding.
5. Dynamic homepage displaying products from MongoDB.
6. Individual product detail pages.
7. Custom 404 and 500 error pages.
8. Session-based shopping cart.
9. Add products to cart with quantity and stock validation.
10. Maximum quantity limit of 7 per product.
11. Update and remove cart items.
12. Clear entire shopping cart.
13. Automatic cleanup of deleted products from cart.
14. Cart subtotal and shipping calculation.
15. Free shipping on orders of Rs. 1900 or above.
16. Cart item count displayed in the header.
17. Flash messages for success and error notifications.
18. Custom middleware for cart count and flash messages.
19. Request logger displaying HTTP method, URL, status code, and response time.

## Project Structure

```text
final/
│
├── models/
│   └── Product.js
│
├── routes/
│   └── cart.js
│
├── public/
│   ├── css/
│   │   └── style.css
│   └── images/
│
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── cart.ejs
│   ├── index.ejs
│   ├── product.ejs
│   ├── 404.ejs
│   └── 500.ejs
│
├── .env
├── .env.example
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to Project Directory

```bash
cd FINAL_LAB/final
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/EcommerceDB
SESSION_SECRET=your_session_secret
```

Make sure MongoDB is running before starting the application.

### 5. Seed the Database

```bash
npm run seed
```

### 6. Start the Application

```bash
npm start
```

Open the following URL in your browser:

```text
http://localhost:5000
```

## Available Routes

| Method | Route | Description |
|---|---|---|
| GET | `/` | Display all products |
| GET | `/product/:id` | Display product details |
| GET | `/cart` | Display shopping cart |
| POST | `/cart/add/:id` | Add product to cart |
| POST | `/cart/update/:id` | Update cart quantity |
| POST | `/cart/remove/:id` | Remove an item from cart |
| POST | `/cart/clear` | Clear the shopping cart |

## Business Rules

- The website contains 12 seeded products.
- Maximum quantity allowed per product is 7.
- Product quantity cannot exceed available stock.
- Shipping charges are Rs. 200.
- Orders of Rs. 1900 or above qualify for free shipping.
- Cart data is maintained using Express sessions.
- Deleted products are automatically removed from the cart.
- User-provided text is rendered using escaped EJS output where applicable.

## Files Created or Modified

- `app.js` – Express application setup, database connection, sessions, middleware, routes, and error handling.
- `models/Product.js` – Product schema and model.
- `routes/cart.js` – Shopping cart functionality.
- `views/index.ejs` – Dynamic homepage.
- `views/product.ejs` – Product details page.
- `views/cart.ejs` – Shopping cart page.
- `views/partials/header.ejs` – Reusable header and flash messages.
- `views/partials/footer.ejs` – Reusable footer.
- `views/404.ejs` – Custom not-found page.
- `views/500.ejs` – Custom server-error page.
- `public/css/style.css` – Website styling and responsive design.
- `.env.example` – Example environment configuration.

## AI Tools Used

ChatGPT was used as an assistance tool for understanding requirements, debugging errors, improving implementation, and reviewing code structure and styling.

## Conclusion

This project demonstrates the implementation of a dynamic e-commerce website using Express.js, EJS, and MongoDB. It includes product management, session-based cart functionality, middleware, flash messages, error handling, and shipping calculations while maintaining the existing Etsy-inspired user interface.