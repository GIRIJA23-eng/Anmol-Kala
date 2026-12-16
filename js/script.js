
const products = [
    {
        name: "Woollen Bouquet",
        description: "A beautiful handmade bouquet crafted with soft wool.",
        price: "₹499",
        image: "images/bouquet.png"
    },
    {
        name: "Thread Art Napkin",
        description: "Elegant handmade napkin decorated with thread art.",
        price: "₹299",
        image: "images/napkin.png"
    },
    {
        name: "Handwritten Letter",
        description: "A vintage-style handwritten letter for special moments.",
        price: "₹199",
        image: "images/letter.png"
    },
    {
        name: "Woollen Keychain",
        description: "A cute handmade woollen keychain.",
        price: "₹149",
        image: "images/keychain.png"
    },
    {
        name: "Handmade Greeting Card",
        description: "A creative greeting card made with love and care.",
        price: "₹199",
        image: "images/greeting.png"
    },
    {
        name: "Floral Embroidery",
        description: "A beautiful floral design created with embroidery.",
        price: "₹399",
        image: "images/threadart_napkin.jpeg"
    }
];

const productsContainer = document.getElementById("products-container");
function displayProducts(productList) {
    productsContainer.innerHTML = "";

    productList.forEach(function(product) {
        const card = document.createElement("article");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="price">${product.price}</div>
            <button type="button" class="add-to-cart-btn">
                Add to Cart
            </button>
        `;

        card.querySelector(".add-to-cart-btn").addEventListener("click", function() {
            addToCart(product.name);
        });

        productsContainer.appendChild(card);
    });
}

displayProducts(products);


// ADD TO CART
let cartCount = 0;

function addToCart(productName) {
    cartCount++;

    document.getElementById("cart-count").textContent =
        "Cart(" + cartCount + ")";

    alert(productName + " added to cart!");
}
// AUTOMATIC CURRENT YEAR
const currentYear = document.getElementById("current-year");

currentYear.textContent = new Date().getFullYear();
// BACK TO TOP BUTTON
const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});
// THEME TOGGLE
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark");
});

// EXTERNAL LINK CONFIRMATION
const externalLinks = document.querySelectorAll('a[target="_blank"]');

externalLinks.forEach(function(link) {
    link.addEventListener("click", function(event) {
        const confirmVisit = confirm(
            "Do you want to visit this external website?"
        );

        if (!confirmVisit) {
            event.preventDefault();
        }
    });
});
// CONTACT FORM VALIDATION
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name.length < 3) {
        event.preventDefault();
        alert("Please enter a name with at least 3 characters.");
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        event.preventDefault();
        alert("Please enter a valid email address.");
        return;
    }

    if (message.length < 10) {
        event.preventDefault();
        alert("Message must contain at least 10 characters.");
        return;
    }

    alert("Opening your email application...");
});
// TIME-BASED GREETING
const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (hour < 12) {
    greeting.textContent = "Good Morning!";
} else if (hour < 17) {
    greeting.textContent = "Good Afternoon!";
} else {
    greeting.textContent = "Good Evening!";
}
const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("music-toggle");

musicToggle.addEventListener("click", function() {

    if (backgroundMusic.paused) {
        backgroundMusic.play();
        musicToggle.textContent = "Music Off";
    } else {
        backgroundMusic.pause();
        musicToggle.textContent = "Music On";
    }

});
// PERSONALIZED WELCOME MESSAGE
const welcomeButton = document.getElementById("welcome-btn");

welcomeButton.addEventListener("click", function() {
    const visitorName = prompt("What is your name?");

    if (visitorName && visitorName.trim().length >= 2) {
        alert("Welcome, " + visitorName.trim() +
              "! Enjoy exploring Anmol Kala.");
    }
    else if (visitorName !== null) {
        alert("Please enter a valid name.");
    }
});
console.log("Personalized Welcome button found:", welcomeButton);
