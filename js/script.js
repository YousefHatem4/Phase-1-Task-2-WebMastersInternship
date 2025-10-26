// DOM elements
const elements = {
    noInternet: document.querySelector('#noInternet'),
    productsGrid: document.querySelector('#productsGrid'),
    cartBadge: document.querySelector('#cartBadge'),
    cartItems: document.querySelector('#cartItems'),
    cartTotal: document.querySelector('#cartTotal'),
    cartDropdown: document.querySelector('#cartDropdown'),
    shoppingCartBtn: document.querySelector('#shoppingCartBtn'),
    searchInput: document.querySelector('#searchInput'),
    searchOption: document.querySelector('#searchOption')
};

// Storage keys
const STORAGE_KEYS = {
    CART: 'productsInCart',
    FAVORITES: 'favorites',
    TOTAL_PRICE: 'totalPrice',
    USERNAME: 'userName'
};

// Products data
const products = [
    { id: 1, title: "Dell G15-5520", category: "Labtop", color: "Black", price: "36870", salePrice: "36270", imageURL: "images/Labtop1.jpg" },
    { id: 2, title: "Lenovo V15", category: "Labtop", color: "gray", price: "13333", salePrice: "13011", imageURL: "images/Labtop2.jpg" },
    { id: 3, title: "HP Victus", category: "Labtop", color: "Black", price: "47699", salePrice: "47438", imageURL: "images/Labtop3.jpg" },
    { id: 4, title: "Dell Vostro", category: "Labtop", color: "Black", price: "29660", salePrice: "29320", imageURL: "images/Labtop4.jpg" },
    { id: 5, title: "R50i", category: "Earbuds", color: "Black", price: "1699", salePrice: "1399", imageURL: "images/Earbuds1.jpg" },
    { id: 6, title: "R100", category: "Earbuds", color: "White", price: "1600", salePrice: "1499", imageURL: "images/Earbuds.jpg" },
    { id: 7, title: "Life P2", category: "Earbuds", color: "Black", price: "2899", salePrice: "2699", imageURL: "images/Earbuds3.jpg" },
    { id: 8, title: "Life Note E", category: "Earbuds", color: "Black", price: "2485", salePrice: "1600", imageURL: "images/Earbuds4.jpg" },
    { id: 9, title: "Generic", category: "Over Ear", color: "Blue", price: "215", salePrice: "185", imageURL: "images/Over Ear1.jpg" },
    { id: 10, title: "Panduo", category: "smart watch", color: "Green", price: "450", salePrice: "375", imageURL: "images/smartwatch1.jpg" },
    { id: 11, title: "Muktrics", category: "smart watch", color: "Black", price: "400", salePrice: "350", imageURL: "images/smartwatch2.jpg" },
    { id: 12, title: "BigPlayer", category: "smart watch", color: "Brown", price: "730", salePrice: "650", imageURL: "images/smartwatch3.jpg" },
    { id: 13, title: "Samsung Galaxy A34", category: "phone", color: "Awesome Silver", price: "11286", salePrice: "10400", imageURL: "images/phone1.jpg" },
    { id: 14, title: "A24", category: "phone", color: "Black", price: "49900", salePrice: "38090", imageURL: "images/phone2.jpg" },
    { id: 15, title: "Oppo Reno 8T", category: "phone", color: "Gold", price: "12793", salePrice: "12445", imageURL: "images/phone3.jpg" },
    { id: 16, title: "Galaxy S22", category: "phone", color: "Green", price: "24299", salePrice: "24899", imageURL: "images/phone4.jpg" },
    { id: 17, title: "Galaxy S22 Ultra", category: "phone", color: "Phantom Black", price: "32800", salePrice: "33400", imageURL: "images/phone5.jpg" },
    { id: 18, title: "Galaxy S21", category: "phone", color: "Light Green", price: "21990", salePrice: "19299", imageURL: "images/phone6.jpg" },
    { id: 19, title: "Galaxy Z Fold5", category: "phone", color: "Light blue", price: "73930", salePrice: "66000", imageURL: "images/phone7.jpg" }
];

let cart = getFromStorage(STORAGE_KEYS.CART) || [];
let totalPrice = parseFloat(getFromStorage(STORAGE_KEYS.TOTAL_PRICE)) || 0;
let searchMode = 'title';

// Get from localStorage
function getFromStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
}

// Save to localStorage
function saveToStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getProductQuantity(productId) {
    return parseInt(localStorage.getItem(`quantity-${productId}`)) || 1;
}

function setProductQuantity(productId, quantity) {
    localStorage.setItem(`quantity-${productId}`, quantity.toString());
}

function findProductById(id) {
    return products.find(product => product.id === id);
}

function getImageHeight(category) {
    const heights = {
        'phone': '330px',
        'smart watch': '240px'
    };
    return heights[category] || '200px';
}

// Check network status
function checkNetworkStatus() {
    elements.noInternet.classList.toggle('hidden', navigator.onLine);
}

window.addEventListener('online', checkNetworkStatus);
window.addEventListener('offline', checkNetworkStatus);
window.addEventListener('load', checkNetworkStatus);

// Check if product is favorite
function isFavorite(productId) {
    const favorites = getFromStorage(STORAGE_KEYS.FAVORITES) || [];
    return favorites.includes(productId);
}

// Toggle favorite
function toggleFavorite(productId) {
    if (!isUserLoggedIn()) {
        redirectToLogin();
        return;
    }

    const favorites = getFromStorage(STORAGE_KEYS.FAVORITES) || [];
    const index = favorites.indexOf(productId);
    const heartIcon = document.querySelector(`#fav-${productId}`);

    if (index === -1) {
        favorites.push(productId);
        heartIcon.classList.remove('far');
        heartIcon.classList.add('fas');
    } else {
        favorites.splice(index, 1);
        heartIcon.classList.remove('fas');
        heartIcon.classList.add('far');
    }

    saveToStorage(STORAGE_KEYS.FAVORITES, favorites);
}

function isUserLoggedIn() {
    return !!localStorage.getItem(STORAGE_KEYS.USERNAME);
}

function redirectToLogin() {
    window.location.href = 'login.html';
}

// Add to cart
function addToCart(productId) {
    if (!isUserLoggedIn()) {
        redirectToLogin();
        return;
    }

    const product = findProductById(productId);
    if (!product) return;

    const existingItemIndex = cart.findIndex(item => item.id === productId);
    
    if (existingItemIndex === -1) {
        cart.push(product);
        saveToStorage(STORAGE_KEYS.CART, cart);

        const quantity = getProductQuantity(productId);
        totalPrice += parseFloat(product.salePrice) * quantity;
        saveToStorage(STORAGE_KEYS.TOTAL_PRICE, totalPrice);

        updateCartUI();
        updateProductButtons(productId, true);
    }
}

// Remove from cart
function removeFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex !== -1) {
        const product = cart[itemIndex];
        const quantity = getProductQuantity(productId);
        
        totalPrice -= parseFloat(product.salePrice) * quantity;
        totalPrice = Math.max(0, totalPrice);
        saveToStorage(STORAGE_KEYS.TOTAL_PRICE, totalPrice);

        cart.splice(itemIndex, 1);
        saveToStorage(STORAGE_KEYS.CART, cart);
        localStorage.removeItem(`quantity-${productId}`);

        updateCartUI();
        updateProductButtons(productId, false);
    }
}

// Increase quantity
function increaseQuantity(productId) {
    const product = findProductById(productId);
    if (!product) return;

    let quantity = getProductQuantity(productId);
    quantity++;
    setProductQuantity(productId, quantity);

    const quantityElement = document.querySelector(`#quantity-${productId}`);
    if (quantityElement) {
        quantityElement.textContent = quantity;
    }

    totalPrice += parseFloat(product.salePrice);
    saveToStorage(STORAGE_KEYS.TOTAL_PRICE, totalPrice);
    updateCartTotal();
}

// Decrease quantity
function decreaseQuantity(productId) {
    const product = findProductById(productId);
    if (!product) return;

    let quantity = getProductQuantity(productId);
    
    if (quantity > 1) {
        quantity--;
        setProductQuantity(productId, quantity);

        const quantityElement = document.querySelector(`#quantity-${productId}`);
        if (quantityElement) {
            quantityElement.textContent = quantity;
        }

        totalPrice -= parseFloat(product.salePrice);
        saveToStorage(STORAGE_KEYS.TOTAL_PRICE, totalPrice);
        updateCartTotal();
    } else {
        removeFromCart(productId);
    }
}

// Update cart UI
function updateCartUI() {
    updateCartBadge();
    renderCartItems();
    updateCartTotal();
}

function updateCartBadge() {
    if (cart.length > 0) {
        elements.cartBadge.classList.remove('hidden');
        elements.cartBadge.textContent = cart.length;
    } else {
        elements.cartBadge.classList.add('hidden');
    }
}

function renderCartItems() {
    if (!elements.cartItems) return;

    elements.cartItems.innerHTML = cart.map(item => {
        const quantity = getProductQuantity(item.id);
        return `
            <div id="cartItem-${item.id}" class="flex justify-between items-center bg-white rounded p-2 mb-2 text-blue-600">
                <span class="flex-1 truncate">${item.title}</span>
                <span class="w-8 text-center font-bold" id="quantity-${item.id}">${quantity}</span>
                <button onclick="decreaseQuantity(${item.id})" class="w-8 h-8 flex items-center justify-center text-red-500 hover:bg-red-50 rounded transition">
                    <i class="fas fa-minus"></i>
                </button>
                <button onclick="increaseQuantity(${item.id})" class="w-8 h-8 flex items-center justify-center text-green-500 hover:bg-green-50 rounded transition">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
        `;
    }).join('');
}

function updateCartTotal() {
    // Recalculate total
    totalPrice = cart.reduce((total, item) => {
        const quantity = getProductQuantity(item.id);
        return total + (parseFloat(item.salePrice) * quantity);
    }, 0);
    
    saveToStorage(STORAGE_KEYS.TOTAL_PRICE, totalPrice);
    
    if (elements.cartTotal) {
        elements.cartTotal.textContent = `${totalPrice.toFixed(2)} EGP`;
    }
}

function toggleCartDropdown() {
    if (cart.length > 0) {
        elements.cartDropdown.classList.toggle('hidden');
    }
}

function updateProductButtons(productId, inCart) {
    const addBtn = document.querySelector(`#add-btn-${productId}`);
    const removeBtn = document.querySelector(`#remove-btn-${productId}`);

    if (addBtn && removeBtn) {
        if (inCart) {
            addBtn.classList.add('hidden');
            removeBtn.classList.remove('hidden');
        } else {
            addBtn.classList.remove('hidden');
            removeBtn.classList.add('hidden');
        }
    }
}

// Create product card
function createProductCard(product) {
    const heartClass = isFavorite(product.id) ? 'fas' : 'far';
    const imageHeight = getImageHeight(product.category);
    const isInCart = cart.some(item => item.id === product.id);

    return `
        <div class="bg-white rounded-lg shadow-md overflow-hidden border border-blue-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <img 
                src="${product.imageURL}" 
                alt="${product.title}" 
                class="w-4/5 mx-auto pt-4"
                style="height: ${imageHeight}; object-fit: contain;"
            />
            <div class="p-4">
                <p class="font-semibold text-gray-800 mb-1">Product: ${product.title}</p>
                <p class="text-gray-600 text-sm mb-1">Category: ${product.category}</p>
                <p class="text-gray-600 text-sm mb-1">Color: ${product.color}</p>
                <p class="text-gray-800 mb-3">
                    Price: 
                    <span class="line-through text-gray-400">${product.price} EGP</span> 
                    <span class="text-blue-600 font-bold">${product.salePrice} EGP</span>
                </p>
                <div class="flex justify-between items-center gap-2">
                    <button 
                        id="add-btn-${product.id}"
                        onclick="addToCart(${product.id})"
                        class="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition ${isInCart ? 'hidden' : ''}"
                    >
                        Add To Cart
                    </button>
                    <button 
                        id="remove-btn-${product.id}"
                        onclick="removeFromCart(${product.id})"
                        class="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition ${isInCart ? '' : 'hidden'}"
                    >
                        Remove
                    </button>
                    <button onclick="toggleFavorite(${product.id})" class="text-2xl hover:scale-110 transition">
                        <i id="fav-${product.id}" class="${heartClass} fa-heart text-blue-600"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Render products
function renderProducts(productsToRender = products) {
    elements.productsGrid.innerHTML = productsToRender
        .map(product => createProductCard(product))
        .join('');
}

// Search products
function searchProducts(searchTerm) {
    if (!searchTerm.trim()) {
        renderProducts();
        return;
    }

    const filtered = products.filter(product => {
        const value = searchMode === 'title' ? product.title : product.category;
        return value.toLowerCase().includes(searchTerm.toLowerCase());
    });

    renderProducts(filtered);
}

function handleSearchOptionChange() {
    const selectedValue = elements.searchOption.value;
    searchMode = selectedValue === 'searchTitle' ? 'title' : 'category';
    elements.searchInput.placeholder = `Search By ${searchMode.charAt(0).toUpperCase() + searchMode.slice(1)}`;
    elements.searchInput.value = '';
    elements.searchInput.focus();
    renderProducts();
}

// Event listeners
if (elements.shoppingCartBtn) {
    elements.shoppingCartBtn.addEventListener('click', toggleCartDropdown);
}

if (elements.searchInput) {
    elements.searchInput.addEventListener('input', (e) => searchProducts(e.target.value));
}

if (elements.searchOption) {
    elements.searchOption.addEventListener('change', handleSearchOptionChange);
}

// Initialize
function init() {
    renderProducts();
    updateCartUI();
    
    if (elements.searchInput) {
        elements.searchInput.placeholder = 'Search By Title';
    }
}

document.addEventListener('DOMContentLoaded', init);

// Global functions
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.increaseQuantity = increaseQuantity;
window.decreaseQuantity = decreaseQuantity;
window.toggleFavorite = toggleFavorite;
