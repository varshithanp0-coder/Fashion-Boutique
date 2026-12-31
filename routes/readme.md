
# 👗 Fashion Boutique Website

A modern, elegant and responsive Fashion Boutique website
designed to provide customers with a beautiful online
fashion shopping experience.

The website includes stylish product collections, product
search, category filtering, shopping cart functionality,
customer contact form and newsletter subscription.

---

## 🌸 Project Overview

Fashion Boutique is an online fashion shopping website
developed using HTML, CSS, JavaScript and Node.js.

The main objective is to create an attractive and
user-friendly platform where customers can explore
fashion collections and discover their favourite styles.

---

## ✨ Features

### Frontend Features
- Modern and elegant website design.
- Responsive layout for mobile, tablet and desktop.
- Attractive homepage and navigation bar.
- Fashion categories and collections.
- Product display cards.
- Product search functionality.
- Category-based product filtering.
- Add to cart button and cart counter.
- Contact form.
- Newsletter subscription section.
- Smooth scrolling and animations.

### Backend Features
- Node.js server.
- Express.js framework.
- REST API for products.
- Get all products.
- Get individual product details.
- Search products by name.
- Filter products by category.
- Filter products by price.
- Sort products by price.
- Contact form API.
- Newsletter subscription API.
- Environment variable configuration.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Website structure |
| CSS3 | Website styling |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| CORS | Cross-origin requests |
| dotenv | Environment configuration |
| MongoDB | Planned database integration |

---

## 📁 Project Structure

Fashion-Boutique/

├── images/

│   ├── fashion-banner.jpg

│   ├── dress1.jpg

│   ├── dress2.jpg

│   ├── top1.jpg

│   ├── bag1.jpg

│   ├── jacket1.jpg

│   └── kurti1.jpg

│

├── routes/

│   └── products.js

│

├── index.html

├── style.css

├── script.js

├── server.js

├── package.json

├── package-lock.json

├── .env

├── .gitignore

└── README.md

---

## 💻 Requirements

Before running the project, install:

1. Visual Studio Code.
2. Node.js.
3. npm (Node Package Manager).
4. Modern web browser.

---

## ⚙️ Installation and Setup

### Step 1: Clone or Download Project

Download the project and open its folder in VS Code.

### Step 2: Install Dependencies

Open the VS Code terminal and execute:

```bash
npm install
```

### Step 3: Install Required Packages

```bash
npm install express cors dotenv
```

### Step 4: Configure Environment Variables

Create a `.env` file in the root folder.

Example:

```env
PORT=3000
NODE_ENV=development
WEBSITE_NAME=Fashion Boutique
WEBSITE_URL=http://localhost:3000
MONGODB_URI=mongodb://127.0.0.1:27017/fashion_boutique
```

### Step 5: Start the Server

Run the following command:

```bash
npm start
```

For development mode:

```bash
npm run dev
```

### Step 6: Open the Website

Open your browser and visit:

http://localhost:3000

---

## 🔗 API Endpoints

### Product API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | Get all products |
| GET | /api/products/1 | Get product by ID |
| GET | /api/products/search/dress | Search products |
| GET | /api/products/category/dresses | Filter by category |
| GET | /api/products/price?min=500&max=2000 | Filter by price |
| GET | /api/products/sort/low-to-high | Sort products by price |

### Contact API

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/contact | Submit contact form |

### Newsletter API

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/subscribe | Subscribe to newsletter |

---

## 🛍️ Product Categories

The website includes different fashion categories:

- Dresses
- Tops
- Accessories
- Jackets
- Ethnic Wear

---

## 🎨 Design Theme

The website uses a luxury boutique-inspired design.

Color palette:

- Rose Pink
- Blush Pink
- White
- Beige
- Rose Gold

Typography:

- Playfair Display
- Poppins

---

## 🔒 Security

- Environment variables are used for configuration.
- Secret credentials should not be uploaded to GitHub.
- `.env` should be included in `.gitignore`.
- Server-side input validation is implemented for contact and newsletter forms.

---

## 🚀 Future Enhancements

The following features can be added in future versions:

1. MongoDB database integration.
2. Customer registration and login.
3. Admin dashboard.
4. Product management system.
5. Shopping cart with quantity management.
6. Online payment gateway integration.
7. Order tracking system.
8. Product reviews and ratings.
9. Wishlist functionality.
10. Email notifications.

---

## 👩‍💻 Developed Using

HTML | CSS | JavaScript | Node.js | Express.js

**Project Name:** Fashion Boutique Website

**Project Type:** E-commerce Fashion Website

**Version:** 1.0.0

---

## 📄 License

This project is created for educational and development
purposes.

You are welcome to customize and improve the project.

---

### Thank You for Visiting Fashion Boutique! 💗

Discover Your Style. Express Your Elegance.
