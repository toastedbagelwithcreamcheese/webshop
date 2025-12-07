const products = [
    {
        id: 1,
        name: "Canon EF 100-400mm f/4.5-5.6 L IS USM",
        price: 214990,
        images: ["img/IMG_2148.jpg", "img/IMG_2149.jpg", "img/IMG_2150.jpg", "img/IMG_2151.jpg"],
        category: "lens",
        desc: "Professzionális teleobjektív természetfotózáshoz."
    },
    {
        id: 2,
        name: "Sigma 2x APO EX Telekonverter (Canon)",
        price: 49990,
        images: ["img/IMG_2152.jpg", "img/IMG_2153.jpg", "img/IMG_2154.jpg"],
        category: "accessory",
        desc: "Megduplázza a gyújtótávolságot."
    },
    {
        id: 3,
        name: "Sigma 70-200mm f/2.8 EX APO DG HSM (Canon)",
        price: 149990,
        images: ["img/IMG_2155.jpg", "img/IMG_2156.jpg", "img/IMG_2157.jpg", "img/IMG_2158.jpg", "img/IMG_2159.jpg", "img/IMG_2160.jpg", "img/IMG_2161.jpg"],
        category: "lens",
        desc: "Nagy fényerejű teleobjektív sportfotózáshoz."
    },
    {
        id: 4,
        name: "Canon EOS 6D (137.000 expo)",
        price: 99990,
        images: ["img/IMG_2162.jpg", "img/IMG_2163.jpg", "img/IMG_2164.jpg", "img/IMG_2165.jpg", "img/IMG_2166.jpg", "img/IMG_2167.jpg", "img/IMG_2168.jpg"],
        category: "camera",
        desc: "Belépő szintű Full-Frame váz."
    },
    {
        id: 5,
        name: "Canon EF 70-200mm f/4 L USM",
        price: 149990,
        images: ["img/IMG_2169.jpg", "img/IMG_2170.jpg", "img/IMG_2171.jpg"],
        category: "lens",
        desc: "Könnyű és éles L-es objektív."
    },
    {
        id: 6,
        name: "Canon EF 50mm f/1.8",
        price: 29990,
        images: ["img/IMG_2172.jpg", "img/IMG_2173.jpg", "img/IMG_2174.jpg", "img/IMG_2175.jpg"],
        category: "lens",
        desc: "A klasszikus 'nifty-fifty' portréobjektív."
    },
    {
        id: 7,
        name: "Canon EF-S 10-18mm f/4.5-5.6 IS STM",
        price: 64990,
        images: ["img/IMG_2176.jpg", "img/IMG_2177.jpg", "img/IMG_2178.jpg", "img/IMG_2179.jpg"],
        category: "lens",
        desc: "Ultranagy látószög APS-C vázakhoz."
    },
    {
        id: 8,
        name: "Nikon D7200 (79.000 expo)",
        price: 99990,
        images: ["img/IMG_2180.jpg", "img/IMG_2181.jpg", "img/IMG_2182.jpg", "img/IMG_2183.jpg"],
        category: "camera",
        desc: "Haladó APS-C váz kiváló dinamikával."
    },
    {
        id: 9,
        name: "Sigma 150-600mm Contemporary (Nikon F)",
        price: 229990,
        images: ["img/IMG_2184.jpg", "img/IMG_2185.jpg", "img/IMG_2186.jpg"],
        category: "lens",
        desc: "Extrém teleobjektív vadfotózáshoz."
    },
    {
        id: 10,
        name: "Canon EF-EOS R Adapter",
        price: 39990,
        images: ["img/IMG_2187.jpg", "img/IMG_2188.jpg"],
        category: "accessory",
        desc: "EF objektívek használata R vázakon."
    },
    {
        id: 11,
        name: "Sigma 85mm f/1.4 EX APO DG HSM",
        price: 149990,
        images: ["img/IMG_2189.jpg", "img/IMG_2190.jpg"],
        category: "lens",
        desc: "Csúcsminőségű portréobjektív."
    },
    {
        id: 12,
        name: "Canon EF 24-105mm f/4 L IS USM",
        price: 149990,
        images: ["img/IMG_2191.jpg", "img/IMG_2192.jpg", "img/IMG_2193.jpg"],
        category: "lens",
        desc: "Univerzális zoom utazáshoz."
    },
    {
        id: 13,
        name: "Sigma 100-300mm f/4 EX APO DG HSM",
        price: 134990,
        images: ["img/IMG_2194.jpg", "img/IMG_2195.jpg"],
        category: "lens",
        desc: "Ritka, kiváló rajzolatú teleobjektív."
    },
    {
        id: 14,
        name: "Canon EOS 90D (23.000 expo)",
        price: 264990,
        images: ["img/IMG_2196.jpg", "img/IMG_2197.jpg", "img/IMG_2198.jpg", "img/IMG_2199.jpg"],
        category: "camera",
        desc: "Nagy felbontású, gyors APS-C váz."
    },
    {
        id: 15,
        name: "Canon EOS 6D (50.000 expo)",
        price: 119990,
        images: ["img/IMG_2200.jpg", "img/IMG_2201.jpg", "img/IMG_2202.jpg", "img/IMG_2203.jpg"],
        category: "camera",
        desc: "Full-Frame váz megkímélt állapotban."
    },
    {
        id: 16,
        name: "Canon EF 50mm f/1.4 USM",
        price: 44990,
        images: ["img/IMG_2204.jpg", "img/IMG_2205.jpg", "img/IMG_2206.jpg"],
        category: "lens",
        desc: "Nagyobb fényerejű standard objektív."
    },
    {
        id: 17,
        name: "Canon EOS 700D (45.000 expo)",
        price: 79990,
        images: ["img/IMG_2207.jpg", "img/IMG_2208.jpg", "img/IMG_2209.jpg", "img/IMG_2210.jpg"],
        category: "camera",
        desc: "Kezdő fotósok ideális társa."
    },
    {
        id: 18,
        name: "Canon EF-S 18-55mm f/3.5-5.6 IS",
        price: 19990,
        images: ["img/IMG_2211.jpg", "img/IMG_2212.jpg", "img/IMG_2213.jpg"],
        category: "lens",
        desc: "Alap kitobjektív."
    },
    {
        id: 19,
        name: "Canon EF 70-300mm f/4-5.6 IS USM",
        price: 79990,
        images: ["img/IMG_2214.jpg", "img/IMG_2215.jpg", "img/IMG_2216.jpg"],
        category: "lens",
        desc: "Kompakt teleobjektív képstabilizátorral."
    },
    {
        id: 20,
        name: "Canon EF 24-105mm f/4 L IS USM",
        price: 149990,
        images: ["img/IMG_2561.jpg", "img/IMG_2562.jpg", "img/IMG_2563.jpg", "img/IMG_2564.jpg"],
        category: "lens",
        desc: "Kompakt teleobjektív képstabilizátorral."
    },
    {
        id: 21,
        name: "Canon EF 70-200mm f/4 L USM",
        price: 149990,
        images: ["img/IMG_2556.jpg", "img/IMG_2557.jpg", "img/IMG_2558.jpg", "img/IMG_2559.jpg", "img/IMG_2560.jpg"],
        category: "lens",
        desc: "Kompakt teleobjektív képstabilizátorral."
    },
    {
        id: 22,
        name: "Sigma 24-70mm f/2.8 EX DG Macro (Canon)",
        price: 159990,
        images: ["img/IMG_2565.jpg", "img/IMG_2566.jpg", "img/IMG_2567.jpg"],
        category: "lens",
        desc: "Kompakt teleobjektív képstabilizátorral."
    },
    {
        id: 23,
        name: "Canon EOS R (70.000 expo)",
        price: 289990,
        images: ["img/canon_eos_r1.png", "img/canon_eos_r2.png", "img/canon_eos_r3.png", "img/canon_eos_r4.png"],
        category: "camera",
        desc: "A Canon EOS R egy tükörnélküli, full-frame váz RF bajonettel, kiváló képminőséggel, gyors autofókuszrendszerrel és erős videó lehetőségekkel."
    },
    {
        id: 24,
        name: "DJI Air 2S Fly More Combo",
        price: 249990,
        images: ["img/drone1.png", "img/drone2.png", "img/drone3.png", "img/drone4.png", "img/drone5.png"],
        category: "drone",
        desc: "Kiváló drón 1 hüvelykes szenzorral és 5.4K videóval."
    }
];

let imageIndices = {};

const productContainer = document.getElementById('product-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const sortSelect = document.getElementById('sortPrice');

function displayProducts(items) {
    productContainer.innerHTML = items.map(product => {
        if (imageIndices[product.id] === undefined) {
            imageIndices[product.id] = 0;
        }
        
        return `
        <div class="product-card">
            <div class="img-container">
                <button class="img-nav prev" onclick="changeImage(${product.id}, -1)"><ion-icon name="chevron-back-outline"></ion-icon></button>
                
                <img src="${product.images[0]}" id="img-${product.id}" alt="${product.name}" loading="lazy">
                
                <button class="img-nav next" onclick="changeImage(${product.id}, 1)"><ion-icon name="chevron-forward-outline"></ion-icon></button></button>
                
                <span class="img-counter" id="counter-${product.id}">1 / ${product.images.length}</span>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="desc">${product.desc}</p>
                <p class="price">${product.price.toLocaleString('hu-HU')} Ft</p>
                <button class="btn-cart" onclick="addToCart(${product.id})">
                    <ion-icon name="cart"></ion-icon> Kosárba
                </button>
            </div>
        </div>
    `}).join('');
}

window.changeImage = function(productId, direction) {
    const product = products.find(p => p.id === productId);
    
    if (product) {
        let currentIndex = imageIndices[productId];
        currentIndex += direction;

        if (currentIndex < 0) {
            currentIndex = product.images.length - 1;
        } else if (currentIndex >= product.images.length) {
            currentIndex = 0;
        }

        imageIndices[productId] = currentIndex;

        const imgElement = document.getElementById(`img-${productId}`);
        const counterElement = document.getElementById(`counter-${productId}`);
        
        imgElement.src = product.images[currentIndex];
        counterElement.textContent = `${currentIndex + 1} / ${product.images.length}`;
    }
};

displayProducts(products);

filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        const category = e.target.dataset.category;
        
        if (category === 'all') {
            displayProducts(products);
        } else {
            const filtered = products.filter(item => item.category === category);
            displayProducts(filtered);
        }
        sortSelect.value = "default";
    });
});

sortSelect.addEventListener('change', (e) => {
    const type = e.target.value;
    const activeCategory = document.querySelector('.filter-btn.active').dataset.category;
    let currentList = activeCategory === 'all' 
        ? [...products] 
        : products.filter(p => p.category === activeCategory);

    if (type === 'asc') {
        currentList.sort((a, b) => a.price - b.price);
    } else if (type === 'desc') {
        currentList.sort((a, b) => b.price - a.price);
    }
    displayProducts(currentList);
});

window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);

    if (product) {
        let cart = getCart();
        
        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.images[0],
                quantity: 1
            });
        }
        saveCart(cart);
        showToast(`${product.name} bekerült a kosárba!`);
    }
};