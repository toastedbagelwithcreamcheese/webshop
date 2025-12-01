// --- HAMBURGER MENÜ ---
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-links");

if (hamburger) {
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });
}

function getCart() {
    const storedCart = localStorage.getItem("focuspoint_cart");
    return storedCart ? JSON.parse(storedCart) : [];
}

function saveCart(cart) {
    localStorage.setItem("focuspoint_cart", JSON.stringify(cart));
    updateCartBadge(); 
}

function updateCartBadge() {
    const cart = getCart();
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    const badge = document.querySelector(".cart-badge");

    if (badge) {
        badge.textContent = totalItems;
        if (totalItems > 0) {
            badge.style.display = "flex";
        } else {
            badge.style.display = "none";
        }
    }
}

function showToast(message) {
    const toast = document.getElementById("toast");
    if (toast) {
        toast.textContent = message;
        toast.className = "toast show";

        setTimeout(function(){ 
            toast.className = toast.className.replace("show", ""); 
        }, 3000);
    }
}

document.addEventListener("DOMContentLoaded", updateCartBadge);