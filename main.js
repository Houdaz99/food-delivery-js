// ================= DÉCONNEXION =================
const logoutBtn = document.querySelector("#logoutBtn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("token");
        alert("Vous êtes déconnecté !");
        window.location.href = "signin.html";
    });
}

// ================= SWIPER =================
if (typeof Swiper !== "undefined") {
    var swiper = new Swiper(".mySwiper", {
        loop: true,
        slidesPerView: 1,
        navigation: {
            nextEl: "#next",
            prevEl: "#prev",
        },
    });
}

// ================= CART ICON =================
const cartIcon = document.querySelector(".cart-icon");
const cartTab = document.querySelector(".cart-tab");
const closeBtn = document.querySelector(".close-btn");
const cardList =
    document.querySelector(".card-list") ||
    document.querySelector(".menu-cards");

const cartList = document.querySelector(".cart-list");
const cartTotal = document.querySelector(".cart-total");
const cartValue = document.querySelector(".cart-value");
const humberger = document.querySelector(".humberger");
const mobileMenu = document.querySelector(".mobile-menu");

if (cartIcon && cartTab) {
    cartIcon.addEventListener("click", (e) => {
        e.preventDefault();
        cartTab.classList.add("cart-tab-active");
    });
}

if (closeBtn && cartTab) {
    closeBtn.addEventListener("click", (e) => {
        e.preventDefault();
        cartTab.classList.remove("cart-tab-active");
    });
}

if (humberger && mobileMenu) {
    humberger.addEventListener("click", () => {
        mobileMenu.classList.toggle("mobile-menu-active");
    });
}

document.querySelectorAll(".mobile-menu a").forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("mobile-menu-active");
    });
});

// ================= PRODUITS =================
let productList = [];
let cartProduct = [];

// ================= ÉTOILES =================
const renderStars = (rating) => {
    rating = parseInt(rating) || 0;
    return [1,2,3,4,5].map(i =>
        i <= rating
            ? '<i class="fa-solid fa-star"></i>'
            : '<i class="fa-regular fa-star"></i>'
    ).join('');
};

// ================= TOTAL =================
const updateTotals = () => {
    let totalPrice = 0;
    let totalQuantity = 0;

    document.querySelectorAll(".item").forEach(item => {
        const priceText = item.querySelector(".item-total")?.textContent || "0";
        const price = parseFloat(priceText.replace("$", "")) || 0;
        const quantity = parseInt(item.querySelector(".quantity-value")?.textContent) || 0;

        totalPrice += price;
        totalQuantity += quantity;
    });

    if (cartTotal) cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
    if (cartValue) cartValue.textContent = totalQuantity;
};

// ================= AFFICHER CARTES =================
const showCards = () => {
    if (!cardList) return;

    cardList.innerHTML = "";

    productList.forEach(product => {
        const orderCard = document.createElement("div");
        orderCard.classList.add("order-card");

        const rating = parseInt(product.rating) || 0;

        orderCard.innerHTML = `
            <div class="card-image">
                <img src="${product.image}">
            </div>

            <h4>${product.name}</h4>

            <div class="stars">
                ${renderStars(rating)}
            </div>

            <h4 class="price">${product.price}</h4>
            <a href="#" class="btn card-btn">Add to Cart</a>
        `;

        cardList.appendChild(orderCard);

        orderCard.querySelector(".card-btn").addEventListener("click", e => {
            e.preventDefault();
            addToCart(product);
        });
    });
};

// ================= AJOUT AU PANIER =================
const addToCart = (product) => {
    const token = localStorage.getItem("token");

    if (!token) {
        alert("Veuillez vous connecter pour ajouter au panier !");
        window.location.href = "signin.html";
        return;
    }

    // 🔴 CORRECTION ICI (_id au lieu de id)
    const exists = cartProduct.find(item => item._id === product._id);
    if (exists) {
        alert("Item already in your cart!");
        return;
    }

    cartProduct.push(product);

    let quantity = 1;
    let price = parseFloat(product.price.replace("$", ""));

    const cartItem = document.createElement("div");
    cartItem.classList.add("item");

    cartItem.innerHTML = `
        <div class="item-image"><img src="${product.image}"></div>
        <div class="detail">
            <h4>${product.name}</h4>
            <h4 class="item-total">${product.price}</h4>
        </div>
        <div class="flex">
            <a href="#" class="quantity-btn minus">-</a>
            <h4 class="quantity-value">${quantity}</h4>
            <a href="#" class="quantity-btn plus">+</a>
        </div>
    `;

    if (cartList) cartList.appendChild(cartItem);
    updateTotals();

    cartItem.querySelector(".plus").onclick = e => {
        e.preventDefault();
        quantity++;
        cartItem.querySelector(".quantity-value").textContent = quantity;
        cartItem.querySelector(".item-total").textContent = `$${(price * quantity).toFixed(2)}`;
        updateTotals();
    };

    cartItem.querySelector(".minus").onclick = e => {
        e.preventDefault();
        if (quantity > 1) {
            quantity--;
            cartItem.querySelector(".quantity-value").textContent = quantity;
            cartItem.querySelector(".item-total").textContent = `$${(price * quantity).toFixed(2)}`;
        } else {
            cartItem.remove();
            cartProduct = cartProduct.filter(item => item._id !== product._id);
        }
        updateTotals();
    };
};
// Canvas background animation
const canvas = document.getElementById("heroCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const colors = ["#BFA03C", "#F2D16B", "#FFFDF7"];

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // rebondir aux bords
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// créer les particules
for (let i = 0; i < 120; i++) {
    particles.push(new Particle());
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

animate();

// redimensionnement responsive
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});


// ================= INIT =================
const initApp = () => {
    fetch("http://localhost:3000/items")
        .then(res => res.json())
        .then(data => {
            productList = data;
            showCards();
        })
        .catch(err => {
            console.error(err);
        });
};

initApp();
