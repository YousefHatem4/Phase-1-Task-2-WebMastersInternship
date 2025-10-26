const STORAGE_KEYS = {
    CART: 'productsInCart',
    FAVORITES: 'favorites',
    TOTAL_PRICE: 'totalPrice'
};

const elements = {
    cartProductsGrid: document.querySelector('#cartProductsGrid'),
    totalPrice: document.querySelector('#totalPrice'),
    carouselInner: document.querySelector('#carouselInner')
};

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
let totalPrice = 0;

function getFromStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
}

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

function removeFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex !== -1) {
        const product = cart[itemIndex];
        const quantity = getProductQuantity(productId);
        
        totalPrice -= parseFloat(product.salePrice) * quantity;
        
        cart.splice(itemIndex, 1);
        saveToStorage(STORAGE_KEYS.CART, cart);
        localStorage.removeItem(`quantity-${productId}`);
        
        const productCard = document.querySelector(`#product-${productId}`);
        if (productCard) {
            productCard.remove();
        }
        
        updateTotalPrice();
    }
}

function increaseQuantity(productId, salePrice) {
    let quantity = getProductQuantity(productId);
    quantity++;
    setProductQuantity(productId, quantity);
    
    const quantityElement = document.querySelector(`#quantity-${productId}`);
    if (quantityElement) {
        quantityElement.textContent = quantity;
    }
    
    totalPrice += parseFloat(salePrice);
    updateTotalPrice();
}

function decreaseQuantity(productId, salePrice) {
    let quantity = getProductQuantity(productId);
    
    if (quantity > 1) {
        quantity--;
        setProductQuantity(productId, quantity);
        
        const quantityElement = document.querySelector(`#quantity-${productId}`);
        if (quantityElement) {
            quantityElement.textContent = quantity;
        }
        
        totalPrice -= parseFloat(salePrice);
        updateTotalPrice();
    } else {
        removeFromCart(productId);
    }
}

function updateTotalPrice() {
    totalPrice = cart.reduce((total, item) => {
        const quantity = getProductQuantity(item.id);
        return total + (parseFloat(item.salePrice) * quantity);
    }, 0);
    
    saveToStorage(STORAGE_KEYS.TOTAL_PRICE, totalPrice);
    
    if (elements.totalPrice) {
        elements.totalPrice.textContent = `${totalPrice.toFixed(2)} EGP`;
    }
}

function createCartProductCard(product) {
    const quantity = getProductQuantity(product.id);
    
    return `
        <div id="product-${product.id}" class="bg-white rounded-lg shadow-md overflow-hidden border border-blue-200">
            <div class="flex flex-col md:flex-row">
                <div class="md:w-1/3 p-4">
                    <img 
                        src="${product.imageURL}" 
                        alt="${product.title}" 
                        class="w-full h-48 object-contain"
                    />
                </div>
                <div class="md:w-2/3 p-4">
                    <div class="mb-4">
                        <p class="font-semibold text-gray-800 mb-1">Product: ${product.title}</p>
                        <p class="text-gray-600 text-sm mb-1">Category: ${product.category}</p>
                        <p class="text-gray-600 text-sm mb-1">Color: ${product.color}</p>
                        <p class="text-gray-800">
                            Price: 
                            <span class="line-through text-gray-400">${product.price} EGP</span> 
                            <span class="text-blue-600 font-bold">${product.salePrice} EGP</span>
                        </p>
                    </div>
                    <div class="flex items-center gap-4">
                        <button 
                            onclick="removeFromCart(${product.id})"
                            class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition"
                        >
                            Remove From Cart
                        </button>
                        <div class="flex items-center gap-3">
                            <button 
                                onclick="decreaseQuantity(${product.id}, ${product.salePrice})"
                                class="w-10 h-10 flex items-center justify-center text-red-600 text-2xl font-bold hover:bg-red-50 rounded transition"
                            >
                                -
                            </button>
                            <span id="quantity-${product.id}" class="text-blue-600 text-xl font-bold w-8 text-center">
                                ${quantity}
                            </span>
                            <button 
                                onclick="increaseQuantity(${product.id}, ${product.salePrice})"
                                class="w-10 h-10 flex items-center justify-center text-green-600 text-2xl font-bold hover:bg-green-50 rounded transition"
                            >
                                +
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderCartProducts() {
    if (!elements.cartProductsGrid) return;
    
    elements.cartProductsGrid.innerHTML = cart
        .map(product => createCartProductCard(product))
        .join('');
    
    updateTotalPrice();
}

function removeFromFavorites(productId) {
    const favorites = getFromStorage(STORAGE_KEYS.FAVORITES) || [];
    const index = favorites.indexOf(productId);
    
    if (index !== -1) {
        favorites.splice(index, 1);
        saveToStorage(STORAGE_KEYS.FAVORITES, favorites);
        renderFavorites();
    }
}

function renderFavorites() {
    const favorites = getFromStorage(STORAGE_KEYS.FAVORITES) || [];
    
    if (!elements.carouselInner || favorites.length === 0) {
        if (elements.carouselInner) {
            elements.carouselInner.innerHTML = '<p class="text-white text-center py-8">No favorites yet</p>';
        }
        return;
    }
    
    const favoriteProducts = favorites
        .map(id => findProductById(id))
        .filter(product => product);
    
    const carouselItems = favoriteProducts.map(product => `
        <div class="bg-white rounded-lg shadow-md overflow-hidden border border-blue-200 p-4">
            <img 
                src="${product.imageURL}" 
                alt="${product.title}" 
                class="w-4/5 mx-auto h-40 object-contain mb-3"
            />
            <div class="flex justify-between items-start">
                <div class="flex-1">
                    <p class="font-semibold text-gray-800 mb-1">Product: ${product.title}</p>
                    <p class="text-gray-600 text-sm">Category: ${product.category}</p>
                </div>
                <button 
                    onclick="removeFromFavorites(${product.id})"
                    class="text-2xl text-blue-600 hover:text-red-600 transition ml-2"
                >
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    elements.carouselInner.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${carouselItems}
        </div>
    `;
}

function init() {
    renderCartProducts();
    renderFavorites();
}

document.addEventListener('DOMContentLoaded', init);

window.removeFromCart = removeFromCart;
window.increaseQuantity = increaseQuantity;
window.decreaseQuantity = decreaseQuantity;
window.removeFromFavorites = removeFromFavorites;
