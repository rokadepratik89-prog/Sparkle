/* --- 🧠 PR SPARKLE JAVASCRIPT LOGIC --- */

// 1. PRODUCT DATA (Simulating Excel JSON)
// Replace these image links with your actual product images
const productsData = [
    {
        id: "PR001",
        name: "Rose Gold Plated Ring",
        price: 299,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=500&q=80",
        whatsapp: "919876543210",
        category: "rings"
    },
    {
        id: "PR002",
        name: "Diamond Stud Earrings",
        price: 450,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=500&q=80",
        whatsapp: "919876543210",
        category: "earrings"
    },
    {
        id: "PR003",
        name: "Layered Necklace Set",
        price: 399,
        image: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&w=500&q=80",
        whatsapp: "919876543210",
        category: "necklaces"
    },
    {
        id: "PR004",
        name: "Charm Bracelet Gold",
        price: 350,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=500&q=80",
        whatsapp: "919876543210",
        category: "bracelets"
    },
    {
        id: "PR005",
        name: "Complete Jewelry Combo Set",
        price: 899,
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=500&q=80",
        whatsapp: "919876543210",
        category: "combos"
    },
    {
        id: "PR006",
        name: "Vintage Ring Band",
        price: 250,
        image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=500&q=80",
        whatsapp: "919876543210",
        category: "rings"
    },
    {
        id: "PR007",
        name: "Pearl Drop Earrings",
        price: 499,
        image: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=500&q=80",
        whatsapp: "919876543210",
        category: "earrings"
    },
    {
        id: "PR008",
        name: "Pendant Necklace Gold",
        price: 320,
        image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=500&q=80",
        whatsapp: "919876543210",
        category: "necklaces"
    }
];

// 2. STATE MANAGEMENT
let cart = JSON.parse(localStorage.getItem('prSparkleCart')) || [];
let currentFilter = 'all';

// 3. DOM ELEMENTS
const productGrid = document.getElementById('productGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const mobileTotalEl = document.getElementById('mobileTotal');
const modal = document.getElementById('viewModal');
const modalImg = document.getElementById('modalImg');

// 4. INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    updateCartUI();
    setupFilters();
});

// 5. RENDER PRODUCTS
function renderProducts(filter) {
    productGrid.innerHTML = '';
    
    const filteredProducts = productsData.filter(product => {
        if (filter === 'all') return true;
        return product.category === filter;
    });

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = '<p style="text-align:center; width:100%; color:#a0a0a0;">No products found in this category.</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        // Determine if trending (randomly for demo)
        const isTrending = Math.random() > 0.7;
        const badge = isTrending ? '<div class="badge">Trending</div>' : '';

        card.innerHTML = `
            ${badge}
            <div class="img-container" onclick="openModal('${product.image}')">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-id">ID: ${product.id}</div>
                <div class="price-row">
                    <span class="price">₹ ${product.price}</span>
                    <span class="shipping">+ Shipping</span>
                </div>
                <button class="whatsapp-btn" onclick="addToCart('${product.id}')">
                    <i class="fab fa-whatsapp"></i> Buy Now
                </button>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// 6. FILTER LOGIC
function setupFilters() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            btn.classList.add('active');
            
            // Get filter value
            const filter = btn.getAttribute('data-filter');
            renderProducts(filter);
        });
    });
}

// 7. CART LOGIC
function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        saveCart();
        updateCartUI();
        toggleCart(); // Open cart to show item added
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('prSparkleCart', JSON.stringify(cart));
}

function updateCartUI() {
    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div style="flex-grow:1;">
                <h4>${item.name}</h4>
                <p style="color:var(--rose-gold);">₹ ${item.price}</p>
            </div>
            <i class="fas fa-trash" style="color:#ff4444; cursor:pointer;" onclick="removeFromCart(${index})"></i>
        `;
        cartItemsContainer.appendChild(itemEl);
    });

    const totalText = `₹ ${total}`;
    cartTotalEl.textContent = totalText;
    mobileTotalEl.textContent = total;
}

function toggleCart() {
    document.body.classList.toggle('cart-open');
}

// 8. WHATSAPP CHECKOUT
function checkoutWhatsApp() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "Hello PR Sparkle! I want to order:%0A";
    let total = 0;

    cart.forEach(item => {
        message += `- ${item.name} (ID: ${item.id}) - ₹${item.price}%0A`;
        total += item.price;
    });

    message += `%0ATotal: ₹${total}%0A%0APlease confirm my order.`;

    // Use the first product's WhatsApp number or a default admin number
    const adminNumber = cart[0].whatsapp; 
    window.open(`https://wa.me/${adminNumber}?text=${message}`, '_blank');
}

// 9. 360 VIEW MODAL
function openModal(imageSrc) {
    modalImg.src = imageSrc;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal on outside click
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}