// Toggle Sidebar Cart
document.addEventListener('DOMContentLoaded', function() {
    // Sample product data
    const products = [
        {
            id: 1,
            name: 'Radiant Glow Foundation',
            price: 29.99,
            image: 'images/product1.jpg',
            description: 'Lightweight foundation with buildable coverage for a natural, radiant finish.'
        },
        {
            id: 2,
            name: 'Matte Liquid Lipstick',
            price: 19.99,
            image: 'images/product2.jpg',
            description: 'Long-lasting matte lipstick with intense color payoff.'
        },
        {
            id: 3,
            name: 'Nourishing Face Serum',
            price: 34.99,
            image: 'images/product3.jpg',
            description: 'Hydrating serum with hyaluronic acid for plump, glowing skin.'
        },
        {
            id: 4,
            name: 'Eyeshadow Palette',
            price: 39.99,
            image: 'images/product4.jpg',
            description: '12 versatile shades for creating endless eye looks.'
        },
        {
            id: 5,
            name: 'Volumizing Mascara',
            price: 24.99,
            image: 'images/product5.jpg',
            description: 'Lengthens and volumizes lashes without clumping.'
        },
        {
            id: 6,
            name: 'Hydrating Face Mist',
            price: 16.99,
            image: 'images/product6.jpg',
            description: 'Refreshing mist with rose water and aloe vera.'
        }
    ];

    // Cart functionality
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Display products on home page
    const productsGrid = document.querySelector('.products-grid');
    if (productsGrid) {
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
                </div>
            `;
            productsGrid.appendChild(productCard);
        });

        // Add to cart event listeners
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                const product = products.find(p => p.id === productId);
                addToCart(product);
            });
        });
    }

    // Add to cart function
    function addToCart(product) {
        const existingItem = cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
        
        updateCart();
        showCartNotification(product.name);
    }

    // Update cart display
    function updateCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
        const cartItems = document.querySelector('.cart-items');
        const cartTotal = document.querySelector('.cart-total p');
        
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
            cartTotal.textContent = 'Total: $0.00';
            return;
        }
        
        cartItems.innerHTML = '';
        let total = 0;
        
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <p class="cart-item-title">${item.name}</p>
                    <p class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</p>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn minus" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    </div>
                </div>
                <i class="fas fa-times cart-item-remove" data-id="${item.id}"></i>
            `;
            cartItems.appendChild(cartItem);
            
            total += item.price * item.quantity;
        });
        
        cartTotal.textContent = `Total: $${total.toFixed(2)}`;
        
        // Add event listeners to quantity buttons
        document.querySelectorAll('.quantity-btn.minus').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                updateQuantity(productId, -1);
            });
        });
        
        document.querySelectorAll('.quantity-btn.plus').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                updateQuantity(productId, 1);
            });
        });
        
        document.querySelectorAll('.cart-item-remove').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                removeFromCart(productId);
            });
        });
    }

    // Update quantity function
    function updateQuantity(productId, change) {
        const itemIndex = cart.findIndex(item => item.id === productId);
        
        if (itemIndex !== -1) {
            cart[itemIndex].quantity += change;
            
            if (cart[itemIndex].quantity <= 0) {
                cart.splice(itemIndex, 1);
            }
            
            updateCart();
        }
    }

    // Remove from cart function
    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        updateCart();
    }

    // Show cart notification
    function showCartNotification(productName) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <p>${productName} added to cart!</p>
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Initialize cart on page load
    updateCart();

    // Toggle sidebar cart
    const cartIcon = document.createElement('div');
    cartIcon.className = 'cart-icon';
    cartIcon.innerHTML = '<i class="fas fa-shopping-cart"></i>';
    if (cart.length > 0) {
        const cartCount = document.createElement('span');
        cartCount.className = 'cart-count';
        cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
        cartIcon.appendChild(cartCount);
    }
    document.querySelector('header').appendChild(cartIcon);
    
    cartIcon.addEventListener('click', function() {
        document.querySelector('.sidebar').classList.toggle('active');
    });

    // Form validation for contact page
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }

    // Form validation for login page
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.elements.email.value;
            const password = this.elements.password.value;
            
            // Simple validation
            if (!email || !password) {
                alert('Please fill in all fields');
                return;
            }
            
            alert('Login successful! Redirecting...');
            window.location.href = 'index.html';
        });
    }

    // Form validation for registration page
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = this.elements.name.value;
            const email = this.elements.email.value;
            const password = this.elements.password.value;
            const confirm = this.elements.confirm.value;
            
            // Simple validation
            if (!name || !email || !password || !confirm) {
                alert('Please fill in all fields');
                return;
            }
            
            if (password !== confirm) {
                alert('Passwords do not match');
                return;
            }
            
            if (!this.elements.terms.checked) {
                alert('Please agree to the terms and conditions');
                return;
            }
            
            alert('Registration successful! You can now login.');
            window.location.href = 'login.html';
        });
    }

    // Mobile menu toggle (for smaller screens)
    const mobileMenuToggle = document.createElement('div');
    mobileMenuToggle.className = 'mobile-menu-toggle';
    mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    document.querySelector('header').prepend(mobileMenuToggle);
    
    mobileMenuToggle.addEventListener('click', function() {
        document.querySelector('nav').classList.toggle('active');
    });
});

// Add notification style dynamically
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    .notification {
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #4CAF50;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
        opacity: 0;
        transition: opacity 0.3s ease;
        z-index: 1000;
    }
    .notification.show {
        opacity: 1;
    }
    .cart-icon {
        position: relative;
        cursor: pointer;
        font-size: 1.5rem;
        color: var(--primary-color);
        
    }
    .cart-count {
        position: absolute;
        top: -10px;
        right: -10px;
        background: var(--primary-color);
        color: white;
        border-radius: 50%;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.8rem;
    }
    @media (max-width: 768px) {
        .cart-icon {
            display: block;
        }
        nav {
            display: none;
        }
        nav.active {
            display: block;
            width: 100%;
        }
        nav ul {
            flex-direction: column;
            align-items: center;
        }
        nav ul li {
            margin: 0.5rem 0;
        }
    }
`;
document.head.appendChild(notificationStyle);