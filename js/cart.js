document.addEventListener("DOMContentLoaded", function() {
    renderCartPage();
    calculateTotals();
});

let currentStep = 1;

function renderCartPage() {
    const cartContainer = document.getElementById("cartItemsContainer");
    const mainBtn = document.getElementById("mainActionBtn");
    
    let cart = getCart();
    
    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart-message">
                <ion-icon name="cart-outline" style="font-size: 3rem; color: #ccc;"></ion-icon>
                <p>A kosarad jelenleg üres.</p>
                <a href="shop.html" class="btn">Vásárlás kezdése</a>
            </div>`;
        updateSummary(0);
        if(mainBtn) mainBtn.style.display = "none";
        return;
    }

    if(mainBtn) mainBtn.style.display = "block";

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;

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
}

window.selectShipping = function(element, price) {
    document.querySelectorAll('.shipping-card').forEach(card => card.classList.remove('selected'));
    element.classList.add('selected');
    
    const radio = element.querySelector('input[type="radio"]');
    radio.checked = true;
    
    calculateTotals();
};

function calculateTotals() {
    let cart = getCart();
    let subTotal = 0;

    cart.forEach(item => {
        subTotal += item.price * item.quantity;
    });

    let shippingCost = 0;
    const selectedShipping = document.querySelector('input[name="shipping"]:checked');
    if (selectedShipping) {
        shippingCost = parseInt(selectedShipping.value);
    }

    document.getElementById("subTotal").textContent = subTotal.toLocaleString('hu-HU') + " Ft";
    
    const shippingDisplay = shippingCost === 0 ? "Ingyenes" : shippingCost.toLocaleString('hu-HU') + " Ft";
    document.getElementById("shippingCostDisplay").textContent = shippingDisplay;
    
    document.getElementById("grandTotal").textContent = (subTotal + shippingCost).toLocaleString('hu-HU') + " Ft";
}

function updateSummary(amount) {
    document.getElementById("subTotal").textContent = amount.toLocaleString('hu-HU') + " Ft";
    document.getElementById("grandTotal").textContent = amount.toLocaleString('hu-HU') + " Ft";
}

window.updateCartItem = function(index, change) {
    let cart = getCart();
    if (cart[index].quantity + change > 0) {
        cart[index].quantity += change;
        saveCart(cart);
        renderCartPage();
        calculateTotals();
    }
};

window.removeCartItem = function(index) {
    let cart = getCart();
    if(confirm("Biztosan törlöd ezt a terméket?")) {
        cart.splice(index, 1);
        saveCart(cart);
        renderCartPage();
        calculateTotals();
    }
};

window.proceedToCheckout = function() {
    if (currentStep === 1) {
        document.getElementById("step-cart-items").style.display = "none";
        document.getElementById("step-checkout-form").style.display = "block";
        document.getElementById("step1-indicator").style.color = "#888";
        document.getElementById("step1-indicator").style.fontWeight = "normal";
        document.getElementById("step2-indicator").style.color = "#e74c3c";
        document.getElementById("step2-indicator").style.fontWeight = "bold";
        
        const btn = document.getElementById("mainActionBtn");
        btn.textContent = "Megrendelés véglegesítése";
        btn.onclick = finalizeOrder; 
        
        currentStep = 2;
        window.scrollTo(0, 0);
    }
};

window.backToCart = function() {
    document.getElementById("step-cart-items").style.display = "block";
    document.getElementById("step-checkout-form").style.display = "none";
    
    document.getElementById("step1-indicator").style.color = "#e74c3c";
    document.getElementById("step1-indicator").style.fontWeight = "bold";
    document.getElementById("step2-indicator").style.color = "#888";
    document.getElementById("step2-indicator").style.fontWeight = "normal";
    
    const btn = document.getElementById("mainActionBtn");
    btn.textContent = "Tovább a szállítási adatokhoz";
    btn.onclick = proceedToCheckout;
    
    currentStep = 1;
};

window.toggleBillingAddress = function() {
    const checkbox = document.getElementById('sameAddress');
    const container = document.getElementById('billingAddressContainer');
    
    if(checkbox.checked) {
        container.style.display = 'none';
    } else {
        container.style.display = 'block';
    }
};

window.finalizeOrder = function() {
    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const address = document.getElementById("customerAddress").value.trim();

    if (!name || !email || !address) {
        alert("Kérlek töltsd ki a kötelező szállítási mezőket (Név, Email, Cím)!");
        return;
    }
    
    const sameAddress = document.getElementById("sameAddress").checked;
    if (!sameAddress) {
        const bName = document.getElementById("billingName").value.trim();
        const bAddr = document.getElementById("billingAddress").value.trim();
        
        if (!bName || !bAddr) {
            alert("Kérlek töltsd ki a számlázási adatokat is!");
            return;
        }
    }
    
    const total = document.getElementById("grandTotal").textContent;
    const orderId = "#FP-" + Math.floor(1000 + Math.random() * 9000);

    document.getElementById("orderId").textContent = orderId;
    document.getElementById("modalName").textContent = name;
    document.getElementById("modalTotal").textContent = total;

    const modal = document.getElementById("successModal");
    modal.classList.add("active");

    localStorage.removeItem("focuspoint_cart");
    updateCartBadge();
};