
/* ==========================================
   FASHION BOUTIQUE
   PRODUCT ROUTES
========================================== */

const express = require("express");

const router = express.Router();


// ==========================================
// PRODUCT DATA
// ==========================================

let products = [
    {
        id: 1,
        name: "Elegant Floral Dress",
        category: "dresses",
        price: 1499,
        description: "Beautiful floral dress for a stylish look.",
        image: "/images/dress1.jpg",
        stock: 10
    },

    {
        id: 2,
        name: "Classic White Top",
        category: "tops",
        price: 899,
        description: "Comfortable and elegant white top.",
        image: "/images/top1.jpg",
        stock: 15
    },

    {
        id: 3,
        name: "Luxury Party Wear",
        category: "dresses",
        price: 2499,
        description: "Premium party wear for special occasions.",
        image: "/images/dress2.jpg",
        stock: 8
    },

    {
        id: 4,
        name: "Fashion Handbag",
        category: "accessories",
        price: 1299,
        description: "Trendy handbag for everyday fashion.",
        image: "/images/bag1.jpg",
        stock: 12
    },

    {
        id: 5,
        name: "Casual Denim Jacket",
        category: "jackets",
        price: 1999,
        description: "Stylish denim jacket for casual outfits.",
        image: "/images/jacket1.jpg",
        stock: 7
    },

    {
        id: 6,
        name: "Traditional Kurti",
        category: "ethnic",
        price: 1599,
        description: "Elegant traditional kurti with beautiful design.",
        image: "/images/kurti1.jpg",
        stock: 9
    }
];


// ==========================================
// GET ALL PRODUCTS
// GET /api/products
// ==========================================

router.get("/", (req, res) => {

    res.status(200).json({

        success: true,

        total: products.length,

        products: products

    });

});


// ==========================================
// GET PRODUCT BY ID
// GET /api/products/:id
// ==========================================

router.get("/:id", (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {

        return res.status(400).json({

            success: false,

            message: "Invalid product ID."

        });

    }

    const product = products.find(item => item.id === id);

    if (!product) {

        return res.status(404).json({

            success: false,

            message: "Product not found."

        });

    }

    res.status(200).json({

        success: true,

        product: product

    });

});


// ==========================================
// SEARCH PRODUCTS
// GET /api/products/search/:name
// ==========================================

router.get("/search/:name", (req, res) => {

    const searchName = req.params.name.toLowerCase();

    const results = products.filter(product =>

        product.name.toLowerCase().includes(searchName)

    );

    res.status(200).json({

        success: true,

        total: results.length,

        products: results

    });

});


// ==========================================
// FILTER PRODUCTS BY CATEGORY
// GET /api/products/category/:category
// ==========================================

router.get("/category/:category", (req, res) => {

    const category = req.params.category.toLowerCase();

    const results = products.filter(product =>

        product.category.toLowerCase() === category

    );

    res.status(200).json({

        success: true,

        category: category,

        total: results.length,

        products: results

    });

});


// ==========================================
// FILTER PRODUCTS BY PRICE
// GET /api/products/price?min=500&max=2000
// ==========================================

router.get("/price", (req, res) => {

    const min = req.query.min === undefined
        ? 0 : Number(req.query.min);

    const max = req.query.max === undefined
        ? Infinity : Number(req.query.max);

    if (
        !Number.isFinite(min) ||
        min < 0 ||
        !(max === Infinity || (Number.isFinite(max) && max >= min))
    ) {

        return res.status(400).json({

            success: false,

            message: "Please provide a valid price range."

        });

    }

    const results = products.filter(product =>

        product.price >= min && product.price <= max

    );

    res.status(200).json({

        success: true,

        total: results.length,

        products: results

    });

});


// ==========================================
// SORT PRODUCTS BY PRICE
// GET /api/products/sort/low-to-high
// ==========================================

router.get("/sort/:order", (req, res) => {

    const order = req.params.order;

    if (!["low-to-high", "high-to-low"].includes(order)) {

        return res.status(400).json({

            success: false,

            message: "Invalid sorting option."

        });

    }

    const sortedProducts = [...products].sort((a, b) => {

        return order === "low-to-high"
            ? a.price - b.price
            : b.price - a.price;

    });

    res.status(200).json({

        success: true,

        products: sortedProducts

    });

});


// ==========================================
// EXPORT ROUTER
// ==========================================

module.exports = router;
