// Cart data
let cart = [];
let cartCount = 0;
let cartTotal = 0;

// DOM elements
const cartLink = document.getElementById('cart-link');
const cartCountEl = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const closeModal = document.querySelector('.close');
const checkoutBtn = document.getElementById('checkout-btn');

// Add to cart functionality
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', (e) => {
        const item = e.target.closest('.menu-item');
        const name = item.dataset.name;
        const price = parseFloat(item.dataset.price);

        // Check if item already in cart
        const existingItem = cart.find(cartItem => cartItem.name === name);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ name, price, quantity: 1 });
        }

        cartCount += 1;
        cartTotal += price;
        updateCartUI();
    });
});

// Update cart UI
function updateCartUI() {
    cartCountEl.textContent = cartCount;
    cartTotalEl.textContent = cartTotal.toFixed(2);

    cartItemsEl.innerHTML = '';
    cart.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.innerHTML = `
            <p>${item.name} x ${item.quantity} - $${(item.price * item.quantity).toFixed(2)}</p>
            <button class="remove-item" data-name="${item.name}">Remove</button>
        `;
        cartItemsEl.appendChild(itemEl);
    });

    // Add remove functionality
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const name = e.target.dataset.name;
            const itemIndex = cart.findIndex(item => item.name === name);
            if (itemIndex > -1) {
                cartCount -= cart[itemIndex].quantity;
                cartTotal -= cart[itemIndex].price * cart[itemIndex].quantity;
                cart.splice(itemIndex, 1);
                updateCartUI();
            }
        });
    });
}

// Modal controls
cartLink.addEventListener('click', () => {
    cartModal.style.display = 'block';
});

closeModal.addEventListener('click', () => {
    cartModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.style.display = 'none';
    }
});

// Checkout (simple alert for demo)
checkoutBtn.addEventListener('click', () => {
    if (cart.length > 0) {
        alert('Order placed! Total: $' + cartTotal.toFixed(2));
        cart = [];
        cartCount = 0;
        cartTotal = 0;
        updateCartUI();
        cartModal.style.display = 'none';
    } else {
        alert('Your cart is empty!');
    }
});

// Smooth scroll to menu
function scrollToMenu() {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}