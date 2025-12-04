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

document.addEventListener("DOMContentLoaded", function() {
    const userIcon = document.querySelector('ion-icon[name="person-outline"]');
    if (userIcon) {
        const link = userIcon.closest('a');
        if (link) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                openAuthModal();
            });
        }
    }
    
    checkLoginState();
});

function openAuthModal() {
    const modal = document.getElementById('authModal');
    const user = JSON.parse(localStorage.getItem('fp_user'));
    
    if (user) {
        showProfileView(user);
    } else {
        showAuthForms();
    }
    
    modal.classList.add('active');
}

function closeAuthModal() {
    document.getElementById('authModal').classList.remove('active');
}

window.onclick = function(event) {
    const modal = document.getElementById('authModal');
    if (event.target == modal) {
        closeAuthModal();
    }
}

function switchAuthTab(tab) {
    const loginView = document.getElementById('loginView');
    const regView = document.getElementById('registerView');
    const tabs = document.querySelectorAll('.auth-tab');
    
    if (tab === 'login') {
        loginView.classList.add('active');
        regView.classList.remove('active');
        tabs[0].classList.add('active');
        tabs[1].classList.remove('active');
    } else {
        loginView.classList.remove('active');
        regView.classList.add('active');
        tabs[0].classList.remove('active');
        tabs[1].classList.add('active');
    }
}

function handleRegister() {
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const pass = document.getElementById('regPass').value;

    if (!name || !email || !pass) {
        alert('Minden mező kitöltése kötelező!');
        return;
    }

    const user = { name: name, email: email };
    localStorage.setItem('fp_user', JSON.stringify(user));
    
    alert('Sikeres regisztráció!');
    showProfileView(user);
    checkLoginState();
}

function handleLogin() {
    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPass').value;

    if (email && pass) {
        const name = email.split('@')[0];
        const user = { name: name.charAt(0).toUpperCase() + name.slice(1), email: email };
        
        localStorage.setItem('fp_user', JSON.stringify(user));
        
        showProfileView(user);
        checkLoginState();
    } else {
        alert('Kérlek add meg a bejelentkezési adatokat!');
    }
}

function handleLogout() {
    localStorage.removeItem('fp_user');
    showAuthForms();
    checkLoginState();
    
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPass').value = '';
}

function showProfileView(user) {
    document.getElementById('authForms').style.display = 'none';
    const profileView = document.getElementById('profileView');
    profileView.style.display = 'block';
    
    document.getElementById('displayUserName').textContent = user.name;
    document.getElementById('displayUserEmail').textContent = user.email;
}

function showAuthForms() {
    document.getElementById('authForms').style.display = 'block';
    document.getElementById('profileView').style.display = 'none';
    switchAuthTab('login');
}

function checkLoginState() {
    const user = JSON.parse(localStorage.getItem('fp_user'));
    const userIcon = document.querySelector('ion-icon[name="person-outline"]');
    
    if (user && userIcon) {
        userIcon.style.color = '#e74c3c';
    } else if (userIcon) {
        userIcon.style.color = 'white';
    }
}

document.addEventListener("DOMContentLoaded", updateCartBadge);