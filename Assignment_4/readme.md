# Assignment 4 — A Real Backend: API, Database, and Authentication

## Project Overview

This assignment upgrades Assignment 3 by replacing the local JSON product data with a real backend server and MongoDB database.

The project uses Node.js and Express.js to develop REST APIs, MongoDB to store application data, and JWT authentication to manage user accounts and protect routes.

**Reference Website:** Same reference site as Assignment 2.

## Technologies Used

- HTML5
- CSS3
- Bootstrap 5
- JavaScript (ES6+)
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt for password hashing
- Fetch API

## Features Implemented

### 1. Backend and Database
- Created an Express.js backend server.
- Connected the application to MongoDB.
- Created Product, User, and Order Mongoose models.
- Imported product data into MongoDB.

### 2. REST API Development
Implemented the following API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Retrieve all products |
| GET | `/api/products/:id` | Retrieve a single product |
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |
| POST | `/api/orders` | Create a new order |

### 3. Authentication and Security
- Implemented user registration and login.
- Passwords are hashed before storage.
- Implemented JWT-based authentication.
- Protected the order creation route using authentication middleware.
- Implemented custom middleware and HTTP status codes.

### 4. Frontend Integration
- Replaced local `products.json` loading with the MongoDB-backed API.
- Used JavaScript Fetch API to communicate with the backend.
- Created Login and Register pages.
- Added client-side form validation.
- Integrated the shopping cart with the backend order API.
- Saved orders in MongoDB and associated them with authenticated users.

## Project Structure

```text
assignment-4/
│
├── server/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
│
├── index.html
├── cart.html
├── login.html
├── register.html
├── script.js
├── style.css
└── README.md
```

## How to Run the Project

1. Install Node.js and MongoDB.
2. Open the server folder in the terminal.
3. Install backend dependencies using `npm install`.
4. Configure the MongoDB connection string and other required environment variables in the `.env` file.
5. Start the Express server using the start command defined in `package.json`.
6. Open the frontend using VS Code Live Server.
7. Register an account, log in, add products to the cart, and place an order.

## Database

**Database:** MongoDB

The application uses MongoDB to store products, user accounts, and customer orders.

## Testing

The following functionality was tested:

- MongoDB connection.
- Product retrieval through the REST API.
- User registration and login.
- JWT token generation and storage.
- Protected order creation.
- Successful order storage in MongoDB.
- Frontend and backend communication.

## Conclusion

Assignment 4 successfully transforms the previous static and interactive website into a full-stack web application with a real backend, database integration, REST APIs, and user authentication.