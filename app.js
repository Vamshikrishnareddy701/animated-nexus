import { pages } from './pages.js';
import { products } from './data.js';

// --- State Management ---
const state = {
    cart: [],
    wishlist: [],
    isCartOpen: false,
};

// --- DOM Elements ---
const appContainer = document.getElementById('app-container');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const emptyCartMsg = document.getElementById('empty-cart-msg');
const cartSubtotalEl = document.getElementById('cart-subtotal');
const cartBadge = document.getElementById('cart-badge');
const wishlistBadge = document.getElementById('wishlist-badge');
const navbar = document.getElementById('navbar');
const loader = document.getElementById('loader');

// --- Routing ---
window.router = {
    navigate: (pageId, params = {}) => {
        if (!pages[pageId]) pageId = 'home';
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Fade out
        appContainer.style.opacity = '0';
        
        setTimeout(() => {
            // Render new page
            appContainer.innerHTML = pages[pageId].render(params);
            
            // Fade in
            appContainer.style.opacity = '1';
            
            // Re-initialize page specific scripts and global observers
            if (pages[pageId].init) pages[pageId].init();
            initIntersectionObserver();
            
            // Update active nav links
            document.querySelectorAll('.nav-link').forEach(link => {
                const targetPage = link.getAttribute('data-page');
                if (targetPage === pageId) {
                    link.classList.add('text-neon-blue');
                } else {
                    link.classList.remove('text-neon-blue');
                }
            });
            
        }, 300); // Wait for fade out
    }
};

// --- Cart & Wishlist Logic ---
window.toggleCart = () => {
    state.isCartOpen = !state.isCartOpen;
    if (state.isCartOpen) {
        cartSidebar.classList.remove('translate-x-full');
        cartOverlay.classList.remove('opacity-0', 'pointer-events-none');
    } else {
        cartSidebar.classList.add('translate-x-full');
        cartOverlay.classList.add('opacity-0', 'pointer-events-none');
    }
};

window.toggleWishlistItem = (productId) => {
    const index = state.wishlist.indexOf(productId);
    if (index > -1) {
        state.wishlist.splice(index, 1);
    } else {
        state.wishlist.push(productId);
    }
    updateBadges();
};

window.addToCart = (event, productId, fromDetail = false) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Add to state
    const existingItem = state.cart.find(item => item.product.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        state.cart.push({ product, quantity: 1 });
    }
    
    updateCartUI();
    updateBadges();

    // Fly animation
    if (event) {
        const button = event.currentTarget;
        let startX, startY;
        let imgSrc = product.image;

        if (fromDetail) {
            const imgEl = document.getElementById('main-product-img');
            const rect = imgEl.getBoundingClientRect();
            startX = rect.left + rect.width / 2;
            startY = rect.top + rect.height / 2;
        } else {
            const cardRect = button.closest('.product-card').getBoundingClientRect();
            startX = cardRect.left + cardRect.width / 2;
            startY = cardRect.top + cardRect.height / 2;
        }

        const cartIcon = document.querySelector('button[onclick="toggleCart()"]');
        const endRect = cartIcon.getBoundingClientRect();

        const flyingItem = document.getElementById('flying-item');
        flyingItem.src = imgSrc;
        flyingItem.style.left = \`\${startX - 32}px\`; // -32 to center the 64x64 item
        flyingItem.style.top = \`\${startY - 32}px\`;
        
        // Use custom property to define translation to destination
        flyingItem.style.setProperty('--tx', \`\${endRect.left - startX}px\`);
        flyingItem.style.setProperty('--ty', \`\${endRect.top - startY}px\`);
        
        // Remove and re-add class to restart animation
        flyingItem.classList.remove('flying');
        void flyingItem.offsetWidth; // trigger reflow
        
        // Apply inline styles for animation destination inside CSS wouldn't work dynamically without keyframe injection, 
        // Instead we use JS animation for the path to be dynamic, but we can just use CSS transition for simplicity here.
        flyingItem.style.opacity = '1';
        flyingItem.style.transform = 'scale(1)';
        flyingItem.style.transition = 'all 0.8s cubic-bezier(0.25, 1, 0.5, 1)';
        
        // Small delay to allow initial styles to apply
        setTimeout(() => {
            flyingItem.style.left = \`\${endRect.left}px\`;
            flyingItem.style.top = \`\${endRect.top}px\`;
            flyingItem.style.transform = 'scale(0.1)';
            flyingItem.style.opacity = '0';
        }, 50);
        
        // Pop effect on cart icon
        setTimeout(() => {
            cartIcon.classList.add('scale-125', 'text-neon-blue');
            setTimeout(() => cartIcon.classList.remove('scale-125', 'text-neon-blue'), 200);
        }, 800);
    }
};

window.removeFromCart = (productId) => {
    state.cart = state.cart.filter(item => item.product.id !== productId);
    updateCartUI();
    updateBadges();
};

window.updateQuantity = (productId, delta) => {
    const item = state.cart.find(item => item.product.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            window.removeFromCart(productId);
        } else {
            updateCartUI();
            updateBadges();
        }
    }
};

const updateCartUI = () => {
    if (state.cart.length === 0) {
        emptyCartMsg.style.display = 'flex';
        cartItemsContainer.innerHTML = '';
        cartItemsContainer.appendChild(emptyCartMsg);
        cartSubtotalEl.textContent = '$0.00';
        return;
    }

    emptyCartMsg.style.display = 'none';
    let subtotal = 0;
    
    cartItemsContainer.innerHTML = state.cart.map(item => {
        subtotal += item.product.price * item.quantity;
        return \`
            <div class="flex gap-4 items-center bg-white/5 p-4 rounded-xl border border-white/10 relative group animate-scale-in">
                <button onclick="window.removeFromCart('\${item.product.id}')" class="absolute -top-2 -right-2 w-6 h-6 bg-darker rounded-full border border-white/20 text-gray-400 flex items-center justify-center hover:text-neon-pink hover:border-neon-pink transition-colors opacity-0 group-hover:opacity-100"><i class="ph ph-x text-xs"></i></button>
                <div class="w-20 h-20 bg-darker rounded-lg p-2">
                    <img src="\${item.product.image}" class="w-full h-full object-contain">
                </div>
                <div class="flex-1">
                    <h4 class="font-bold text-sm">\${item.product.name}</h4>
                    <div class="text-neon-blue font-bold text-sm mb-2">$\${item.product.price.toFixed(2)}</div>
                    <div class="flex items-center gap-3">
                        <button onclick="window.updateQuantity('\${item.product.id}', -1)" class="w-6 h-6 rounded bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"><i class="ph ph-minus text-xs"></i></button>
                        <span class="text-sm w-4 text-center">\${item.quantity}</span>
                        <button onclick="window.updateQuantity('\${item.product.id}', 1)" class="w-6 h-6 rounded bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"><i class="ph ph-plus text-xs"></i></button>
                    </div>
                </div>
            </div>
        \`;
    }).join('');

    cartSubtotalEl.textContent = \`$\${subtotal.toFixed(2)}\`;
};

const updateBadges = () => {
    // Cart Badge
    const cartCount = state.cart.reduce((acc, item) => acc + item.quantity, 0);
    if (cartCount > 0) {
        cartBadge.textContent = cartCount;
        cartBadge.classList.remove('opacity-0', 'scale-0');
        cartBadge.classList.add('opacity-100', 'scale-100');
    } else {
        cartBadge.classList.remove('opacity-100', 'scale-100');
        cartBadge.classList.add('opacity-0', 'scale-0');
    }

    // Wishlist Badge
    const wlCount = state.wishlist.length;
    if (wlCount > 0) {
        wishlistBadge.textContent = wlCount;
        wishlistBadge.classList.remove('opacity-0', 'scale-0');
        wishlistBadge.classList.add('opacity-100', 'scale-100');
    } else {
        wishlistBadge.classList.remove('opacity-100', 'scale-100');
        wishlistBadge.classList.add('opacity-0', 'scale-0');
    }
};

// --- Scroll & Micro-interactions ---
const handleScroll = () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
};
window.addEventListener('scroll', handleScroll);

const initIntersectionObserver = () => {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(el => observer.observe(el));
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Set up nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = e.currentTarget.getAttribute('data-page');
            if (page) window.router.navigate(page);
        });
    });

    // Remove loading screen
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
            // Navigate to home initially
            window.router.navigate('home');
        }, 700);
    }, 1500); // Show loader for 1.5s
});
