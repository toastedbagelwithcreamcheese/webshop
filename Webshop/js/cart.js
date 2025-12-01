document.addEventListener("DOMContentLoaded", function() {
    renderCartPage();

    // Rendelés gomb
    const checkoutBtn = document.getElementById("checkoutBtn");
    if(checkoutBtn) {
        checkoutBtn.addEventListener("click", handleCheckout);
    }
});

function renderCartPage() {
    const cartContainer = document.getElementById("cartItemsContainer");
    const subTotalEl = document.getElementById("subTotal");
    const grandTotalEl = document.getElementById("grandTotal");
    
    let cart = getCart(); // main.js-ből
    let total = 0;

    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart-message">
                <ion-icon name="cart-outline" style="font-size: 3rem; color: #ccc;"></ion-icon>
                <p>A kosarad jelenleg üres.</p>
                <a href="shop.html" class="btn">Vásárlás kezdése</a>
            </div>`;
        subTotalEl.textContent = "0 Ft";
        grandTotalEl.textContent = "0 Ft";
        return;
    }

    // Termékek generálása
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartContainer.innerHTML += `
            <div class="cart-item-row">
                <div class="cart-img-box">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-info-box">
                    <h4>${item.name}</h4>
                    <p class="unit-price">${item.price.toLocaleString('hu-HU')} Ft / db</p>
                </div>
                <div class="cart-controls-box">
                    <div class="qty-wrapper">
                        <button onclick="updateCartItem(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateCartItem(${index}, 1)">+</button>
                    </div>
                    <p class="item-total-price">${itemTotal.toLocaleString('hu-HU')} Ft</p>
                    <button class="delete-btn" onclick="removeCartItem(${index})">
                        <ion-icon name="trash-outline"></ion-icon>
                    </button>
                </div>
            </div>
        `;
    });

    subTotalEl.textContent = total.toLocaleString('hu-HU') + " Ft";
    grandTotalEl.textContent = total.toLocaleString('hu-HU') + " Ft";
}

// Mennyiség módosítása
window.updateCartItem = function(index, change) {
    let cart = getCart();
    if (cart[index].quantity + change > 0) {
        cart[index].quantity += change;
        saveCart(cart); // Mentés + Badge frissítés
        renderCartPage(); // Újrarajzolás
    }
};

// Törlés
window.removeCartItem = function(index) {
    let cart = getCart();
    if(confirm("Biztosan törlöd ezt a terméket?")) {
        cart.splice(index, 1);
        saveCart(cart);
        renderCartPage();
    }
};

// Rendelés leadása
function handleCheckout() {
    let cart = getCart();
    if (cart.length === 0) {
        alert("A kosár üres!");
        return;
    }
    
    const total = document.getElementById("grandTotal").textContent;
    if(confirm(`Szeretnéd leadni a rendelést összesen ${total} értékben?`)) {
        alert("Sikeres rendelés! Köszönjük.");
        localStorage.removeItem("focuspoint_cart"); // Kosár ürítése
        updateCartBadge(); // Badge nullázása
        renderCartPage(); // Oldal frissítése (üres lesz)
    }
}