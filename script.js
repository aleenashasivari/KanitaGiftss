
const WHATSAPP_NUMBER = "38348190423";


/* =====================================
   PRODUKTET
===================================== */

const products = [
    {
        id: 1,
        name: "Mint Birthday Set",
        category: "birthday",
        categoryName: "Ditëlindje",
        
        description: "Set elegant për dekorimin e ditëlindjes.",
        image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=700&q=85",
        tag: "POPULAR"
    },

    {
        id: 2,
        name: "Elegant Wedding Decor",
        category: "wedding",
        categoryName: "Dasma",
        
        description: "Dekorim elegant për ditën tuaj të veçantë.",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=85",
        tag: "ELEGANT"
    },

    {
        id: 3,
        name: "Engagement Decoration",
        category: "engagement",
        categoryName: "Fejesa",
        
        description: "Dekorim romantik dhe i personalizuar.",
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=700&q=85",
        tag: "NEW"
    },

    {
        id: 4,
        name: "Party Balloon Set",
        category: "birthday",
        categoryName: "Ditëlindje",
        
        description: "Balona dekorative për festa të ndryshme.",
        image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=700&q=85",
        tag: "POPULAR"
    },

    {
        id: 5,
        name: "Baby Shower Decor",
        category: "events",
        categoryName: "Evente",
       
        description: "Dekorim i ëmbël për baby shower.",
        image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=700&q=85",
        tag: "SPECIAL"
    },

    {
        id: 6,
        name: "Welcome Event Decor",
        category: "events",
        categoryName: "Evente",
        
        description: "Dekorim për pritje dhe evente speciale.",
        image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=700&q=85",
        tag: "ELEGANT"
    },

    {
        id: 7,
        name: "Birthday Table Decor",
        category: "birthday",
        categoryName: "Ditëlindje",
       
        description: "Dekorim i bukur për tavolinën e festës.",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=700&q=85",
        tag: "NEW"
    },

    {
        id: 8,
        name: "Wedding Table Set",
        category: "wedding",
        categoryName: "Dasma",
       
        description: "Detaje elegante për tavolinat e dasmës.",
        image: "table set.jpg",
        tag: "SPECIAL"
    }
];


/* =====================================
   ELEMENTET HTML
===================================== */

const productGrid = document.getElementById("productGrid");

const filterButtons = document.querySelectorAll(".filter-btn");

const searchInput = document.getElementById("searchInput");

const cartButton = document.getElementById("cartButton");

const cartModal = document.getElementById("cartModal");

const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");

const cartTotal = document.getElementById("cartTotal");

const checkoutButton = document.getElementById("checkoutButton");

const menuToggle = document.getElementById("menuToggle");

const navigation = document.getElementById("navigation");

const contactWhatsApp = document.getElementById("contactWhatsApp");


/* =====================================
   SHPORTA
===================================== */

let cart = [];

let currentFilter = "all";


/* =====================================
   SHFAQJA E PRODUKTEVE
===================================== */

function displayProducts() {

    const searchTerm = searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(product => {

        const matchesCategory =
            currentFilter === "all" ||
            product.category === currentFilter;

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.categoryName.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });


    if (filteredProducts.length === 0) {

        productGrid.innerHTML = `
            <div class="empty-results">
                <h3>Nuk u gjet asnjë produkt.</h3>
                <p>Provo të kërkosh me një emër tjetër.</p>
            </div>
        `;

        return;
    }


    productGrid.innerHTML = filteredProducts.map(product => {

        return `
            <article class="product-card">

                <div class="product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy">

                    <span class="product-tag">
                        ${product.tag}
                    </span>

                </div>

                <div class="product-info">

                    <span class="product-category">
                        ${product.categoryName}
                    </span>

                    <h3>${product.name}</h3>

                    <p class="product-description">
                        ${product.description}
                    </p>

                    <div class="product-bottom">

                       

                        <button
                            class="add-btn"
                            onclick="addToCart(${product.id})">

                            + Shto në shportë

                        </button>

                    </div>

                </div>

            </article>
        `;

    }).join("");

}


/* =====================================
   FILTRIMI I PRODUKTEVE
===================================== */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        displayProducts();

    });

});


/* =====================================
   KËRKIMI
===================================== */

searchInput.addEventListener("input", () => {

    displayProducts();

});


/* =====================================
   SHTIMI NË SHPORTË
===================================== */

function addToCart(productId) {

    const product = products.find(item => item.id === productId);

    if (!product) {
        return;
    }

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

}


/* =====================================
   HEQJA NGA SHPORTA
===================================== */

function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    updateCart();

}


/* =====================================
   NDRYSHIMI I SASISË
===================================== */

function changeQuantity(productId, amount) {

    const item = cart.find(product => product.id === productId);

    if (!item) {
        return;
    }

    item.quantity += amount;

    if (item.quantity <= 0) {

        removeFromCart(productId);

        return;

    }

    updateCart();

}


/* =====================================
   PËRDITËSIMI I SHPORTËS
===================================== */

function updateCart() {

    const totalQuantity = cart.reduce((sum, item) => {

        return sum + item.quantity;

    }, 0);


   


    cartCount.textContent = totalQuantity;

   


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Shporta është e zbrazët.
            </p>
        `;

        return;

    }


    cartItems.innerHTML = cart.map(item => {

        return `
            <div class="cart-item">

                <div>

                    <h3>${item.name}</h3>

                   
                    <button
                        class="remove-item"
                        onclick="removeFromCart(${item.id})">

                        Hiq produktin

                    </button>

                </div>

                <div>

                    <button
                        class="add-btn"
                        onclick="changeQuantity(${item.id}, 1)">

                        +

                    </button>

                    <button
                        class="add-btn"
                        onclick="changeQuantity(${item.id}, -1)">

                        −

                    </button>

                </div>

            </div>
        `;

    }).join("");

}


/* =====================================
   HAPJA E SHPORTËS
===================================== */

cartButton.addEventListener("click", () => {

    cartModal.classList.add("show");

});


/* =====================================
   MBYLLJA E SHPORTËS
===================================== */

closeCart.addEventListener("click", () => {

    cartModal.classList.remove("show");

});


cartModal.addEventListener("click", event => {

    if (event.target === cartModal) {

        cartModal.classList.remove("show");

    }

});


/* =====================================
   POROSIA NË WHATSAPP
===================================== */


function sendWhatsAppOrder() {

    if (cart.length === 0) {

        alert("Shporta është e zbrazët!");

        return;

    }

    if (WHATSAPP_NUMBER.includes("X")) {

        alert(
            "Së pari vendose numrin tënd të WhatsApp-it në script.js."
        );

        return;

    }

    let message = "Përshëndetje Amina's Dekor! 🌿\n\n";

    message += "Dëshiroj të informohem për këto produkte:\n\n";

    cart.forEach(item => {

        message += "• " + item.name;
        message += " (Sasia: " + item.quantity + ")\n";

    });

    message += "\nJu lutem më informoni për çmimin e këtyre produkteve.";

    message += "\n\nFaleminderit!";

    const whatsappURL =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

}



/* =====================================
   BUTONI I POROSISË
===================================== */

checkoutButton.addEventListener("click", () => {

    sendWhatsAppOrder();

});


/* =====================================
   KONTAKTI WHATSAPP
===================================== */

contactWhatsApp.addEventListener("click", event => {

    event.preventDefault();

    if (WHATSAPP_NUMBER.includes("X")) {

        alert(
            "Vendose numrin tënd të WhatsApp-it në script.js."
        );

        return;

    }

    const message =
        "Përshëndetje Amina's Dekor! Dëshiroj të informohem për dekorimet.";

    const url =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank");

});


/* =====================================
   MENUJA MOBILE
===================================== */

menuToggle.addEventListener("click", () => {

    navigation.classList.toggle("active");

});


/* MBYLLJA E MENUSË KUR KLIKOJMË NË LINK */

navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("active");

    });

});


/* =====================================
   KATEGORITË NË BALLINË
===================================== */

document.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("click", () => {

        const category = card.dataset.category;

        currentFilter = category;


        filterButtons.forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.filter === category
            );

        });


        displayProducts();

    });

});


/* =====================================
   NISJA E WEBSITE-IT
===================================== */

displayProducts();

updateCart();