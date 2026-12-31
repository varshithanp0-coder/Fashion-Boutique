
/* ==========================================
   FASHION BOUTIQUE WEBSITE
   BACKEND SERVER - NODE.JS + EXPRESS
========================================== */

// Import Express
const express = require("express");
const cors = require("cors");
const path = require("path");

// Create Express application
const app = express();

// Set port number
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend files
app.use(express.static(__dirname));


// ==========================================
// PRODUCT DATA
// ==========================================

const products = [
    {
        id: 1,
        name: "Elegant Floral Dress",
        category: "dresses",
        price: 1499,
        image: "images/dress1.jpg"
    },
    {
        id: 2,
        name: "Classic White Top",
        category: "tops",
        price: 899,
        image: "images/top1.jpg"
    },
    {
        id: 3,
        name: "Luxury Party Wear",
        category: "dresses",
        price: 2499,
        image: "images/dress2.jpg"
    },
    {
        id: 4,
        name: "Fashion Handbag",
        category: "accessories",
        price: 1299,
        image: "images/bag1.jpg"
    }
];


// ==========================================
// HOME ROUTE
// ==========================================

app.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "index.html"));

});


// ==========================================
// GET ALL PRODUCTS
// ==========================================

app.get("/api/products", (req, res) => {

    res.status(200).json({
        success: true,
        message: "Products fetched successfully",
        products: products
    });

});


// ==========================================
// GET SINGLE PRODUCT
// ==========================================

app.get("/api/products/:id", (req, res) => {

    const product = products.find(
        item => item.id === Number(req.params.id)
    );

    if (!product) {

        return res.status(404).json({
            success: false,
            message: "Product not found"
        });

    }

    res.status(200).json({
        success: true,
        product: product
    });

});


// ==========================================
// CONTACT FORM
// ==========================================

app.post("/api/contact", (req, res) => {

    const { name, email, message } = req.body;

    // Validate form details
    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof message !== "string" ||
        !name.trim() ||
        !email.trim() ||
        !message.trim()
    ) {

        return res.status(400).json({
            success: false,
            message: "Please fill in all fields correctly."
        });

    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {

        return res.status(400).json({
            success: false,
            message: "Please enter a valid email."
        });

    }

    // Demo response
    console.log("New Contact Message:");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);

    res.status(200).json({
        success: true,
        message: "Thank you! Your message has been received."
    });

});


// ==========================================
// NEWSLETTER SUBSCRIPTION
// ==========================================

const subscribers = new Set();

app.post("/api/subscribe", (req, res) => {

    const { email } = req.body;

    if (typeof email !== "string" || !email.trim()) {

        return res.status(400).json({
            success: false,
            message: "Please enter your email address."
        });

    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {

        return res.status(400).json({
            success: false,
            message: "Invalid email address."
        });

    }

    const normalizedEmail = email.trim().toLowerCase();

    if (subscribers.has(normalizedEmail)) {

        return res.status(409).json({
            success: false,
            message: "You are already subscribed!"
        });

    }

    subscribers.add(normalizedEmail);

    console.log("New Subscriber:", normalizedEmail);

    res.status(201).json({
        success: true,
        message: "Successfully subscribed to our newsletter!"
    });

});


// ==========================================
// SERVER ERROR HANDLING
// ==========================================

app.use((req, res) => {

    res.status(404).json({
        success: false,
        message: "Requested page or API route not found."
    });

});


// ==========================================
// START SERVER
// ==========================================

app.listen(PORT, () => {

    console.log("----------------------------------");
    console.log(" FASHION BOUTIQUE SERVER STARTED");
    console.log("----------------------------------");
    console.log(`Website: http://localhost:${PORT}`);
    console.log(`Products: http://localhost:${PORT}/api/products`);
    console.log("----------------------------------");

});
