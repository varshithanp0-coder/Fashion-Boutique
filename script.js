
/* =====================================
   FASHION BOUTIQUE WEBSITE
   JavaScript Functionality
===================================== */

// 1. Mobile Navigation Menu

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("active");
        menuBtn.classList.toggle("active");
    });
}

// Close menu after clicking a navigation link

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav?.classList.remove("active");
        menuBtn?.classList.remove("active");
    });
});


// 2. Shopping Cart Functionality

let cartCount = 0;

const cartCounter = document.querySelector("#cart-count");

document.querySelectorAll(".add-to-cart").forEach(button => {

    button.addEventListener("click", () => {

        cartCount++;

        if (cartCounter) {
            cartCounter.textContent = cartCount;
        }

        button.textContent = "Added to Cart ✓";

        button.style.backgroundColor = "#6b9872";

        setTimeout(() => {
            button.textContent = "Add to Cart";
            button.style.backgroundColor = "";
        }, 1500);

    });

});


// 3. Product Search Functionality

const searchInput = document.querySelector("#search-input");

if (searchInput) {

    searchInput.addEventListener("input", () => {

        const searchValue = searchInput.value.toLowerCase();

        document.querySelectorAll(".product-card").forEach(product => {

            const productName =
                product.querySelector("h3")?.textContent.toLowerCase() || "";

            product.style.display =
                productName.includes(searchValue) ? "" : "none";

        });

    });

}


// 4. Product Category Filtering

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.category;

        document.querySelectorAll(".product-card").forEach(product => {

            const productCategory = product.dataset.category;

            if (category === "all" || productCategory === category) {
                product.style.display = "";
            } else {
                product.style.display = "none";
            }

        });

        filterButtons.forEach(btn => btn.classList.remove("selected"));

        button.classList.add("selected");

    });

});


// 5. Contact Form Validation

const contactForm = document.querySelector(".contact form");

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = contactForm.querySelector('input[name="name"]');
        const email = contactForm.querySelector('input[name="email"]');

        if (!name?.value.trim() || !email?.value.trim()) {
            alert("Please enter your name and email address.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {
            alert("Please enter a valid email address.");
            return;
        }

        alert("Thank you for contacting us! We will get back to you soon.");

        contactForm.reset();

    });

}


// 6. Smooth Scrolling

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});


// 7. Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    ".product-card, .category-card, .about-content, .section-title"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });

}


// 8. Back To Top Button

const backToTop = document.querySelector("#back-to-top");

if (backToTop) {

    window.addEventListener("scroll", () => {

        backToTop.style.display =
            window.scrollY > 300 ? "block" : "none";

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// 9. Newsletter Subscription

const newsletterForm = document.querySelector("#newsletter-form");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const email = newsletterForm.querySelector("input");

        if (!email || !email.value.trim()) {
            alert("Please enter your email address.");
            return;
        }

        alert("Thank you for subscribing to our fashion updates!");

        newsletterForm.reset();

    });

}


// 10. Current Year in Footer

const yearElement = document.querySelector("#current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 11. Welcome Message

console.log("Welcome to our Fashion Boutique!");
console.log("Discover your unique fashion style.");
