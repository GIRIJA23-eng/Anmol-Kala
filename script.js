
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

products.forEach(function(product) {
    const card = document.createElement("div");

    card.className = "product-card";

    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="price">${product.price}</div>
        <button onclick="addToCart('${product.name}')">
            Add to Cart
        </button>
    `;

    productsContainer.appendChild(card);
});