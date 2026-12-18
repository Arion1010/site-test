const plants = [
    { name: "Samambaia Serena", desc: "Folhagem verde cheia de detalhes.", price: 89.90, emoji: "🌿" },
    { name: "Costela-de-Adão", desc: "Uma folha tropical para destacar o ambiente.", price: 129.90, emoji: "🌱" },
    { name: "Suculenta Solar", desc: "Compacta, resistente e fácil de cuidar.", price: 49.90, emoji: "🪴" }
];

const grid = document.getElementById("plants-grid");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartSidebar = document.getElementById("cart-sidebar");
const cartOverlay = document.getElementById("cart-overlay");
const modal = document.getElementById("product-modal");
const modalIcon = document.getElementById("modal-3d");
let cart = [];
let selectedPlant = null;

function formatPrice(value) {
    return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

plants.forEach((plant, index) => {
    const card = document.createElement("article");
    card.className = "plant-card";
    card.innerHTML = `
        <div class="plant-preview">${plant.emoji}</div>
        <div class="plant-info">
            <h3>${plant.name}</h3>
            <p>${plant.desc}</p>
            <span class="plant-price">${formatPrice(plant.price)}</span>
        </div>
    `;
    card.addEventListener("click", () => openModal(index));
    grid.appendChild(card);
});

function openModal(index) {
    selectedPlant = plants[index];
    document.getElementById("modal-title").textContent = selectedPlant.name;
    document.getElementById("modal-desc").textContent = selectedPlant.desc;
    document.getElementById("modal-price").textContent = formatPrice(selectedPlant.price);
    modalIcon.textContent = selectedPlant.emoji;
    modal.classList.add("open");
}

document.getElementById("modal-close").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.classList.remove("open");
});

function openCart() {
    cartSidebar.classList.add("open");
    cartOverlay.classList.add("open");
}

function closeCart() {
    cartSidebar.classList.remove("open");
    cartOverlay.classList.remove("open");
}

document.getElementById("cart-btn").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.getElementById("modal-add").addEventListener("click", () => {
    cart.push(selectedPlant);
    renderCart();
    modal.classList.remove("open");
    openCart();
});

function renderCart() {
    cartCount.textContent = cart.length;
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Seu carrinho está vazio 🌱</p>';
        cartTotal.textContent = formatPrice(0);
        return;
    }

    cartItems.innerHTML = cart.map((plant) => `
        <p>${plant.emoji} <strong>${plant.name}</strong><br>${formatPrice(plant.price)}</p>
    `).join("");
    cartTotal.textContent = formatPrice(cart.reduce((sum, plant) => sum + plant.price, 0));
}

document.getElementById("checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) return;
    alert("Obrigado! Esta demonstração não processa pagamentos.");
});

document.getElementById("menu-btn").addEventListener("click", () => {
    document.querySelector(".nav-links").classList.toggle("open");
});

document.getElementById("contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Mensagem recebida! Entraremos em contato em breve.");
    event.target.reset();
});
