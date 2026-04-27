import { products, categories } from './data.js';

// Shared Components
const createProductCard = (product) => `
    <div class="product-card glass-card rounded-2xl overflow-hidden group cursor-pointer relative" onclick="window.router.navigate('product', '${product.id}')">
        ${product.tag ? `<div class="absolute top-4 right-4 z-10 bg-neon-blue text-dark text-xs font-bold px-3 py-1 rounded-full animate-pulse-glow">${product.tag}</div>` : ''}
        <div class="relative h-64 overflow-hidden bg-darker flex items-center justify-center p-6">
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
            <img src="${product.image}" alt="${product.name}" class="product-img object-contain h-full w-full relative z-0 drop-shadow-[0_10px_15px_rgba(0,240,255,0.2)]">
            
            <!-- Quick Actions -->
            <div class="absolute bottom-4 left-0 w-full px-4 z-20 flex justify-between items-center opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <button class="bg-white/10 hover:bg-neon-pink text-white w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-colors" onclick="event.stopPropagation(); window.toggleWishlistItem('${product.id}')">
                    <i class="ph ph-heart text-xl"></i>
                </button>
                <button class="bg-neon-blue text-dark font-bold px-4 py-2 rounded-full hover:bg-white transition-colors flex items-center gap-2" onclick="event.stopPropagation(); window.addToCart(event, '${product.id}')">
                    <i class="ph ph-plus-circle text-xl"></i> Add
                </button>
            </div>
        </div>
        <div class="p-5 border-t border-white/5">
            <div class="text-xs text-gray-400 mb-1 uppercase tracking-wider">${categories.find(c => c.id === product.category)?.name}</div>
            <h3 class="font-display text-xl font-bold mb-2">${product.name}</h3>
            <div class="text-neon-blue font-bold text-lg">$${product.price.toFixed(2)}</div>
        </div>
    </div>
`;

export const pages = {
    home: {
        render: () => `
            <!-- Hero Section -->
            <section class="relative min-h-screen flex items-center pt-20 px-8 lg:px-16 overflow-hidden">
                <div class="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
                    <div class="animate-slide-up">
                        <div class="inline-block border border-neon-purple/30 bg-neon-purple/10 text-neon-purple px-4 py-1.5 rounded-full text-sm font-bold tracking-wider mb-6">NEW COLLECTION 2026</div>
                        <h1 class="font-display text-6xl md:text-8xl font-black leading-tight mb-6 tracking-tighter">
                            THE <span class="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-white">FUTURE</span><br>
                            IS NOW.
                        </h1>
                        <p class="text-gray-400 text-lg md:text-xl max-w-lg mb-10 leading-relaxed font-light">
                            Elevate your reality with next-generation cybernetic accessories. Designed for peak performance in the digital age.
                        </p>
                        <div class="flex flex-wrap gap-6">
                            <button class="btn-glow-blue bg-neon-blue text-dark font-bold px-8 py-4 rounded-full hover:bg-white transition-all flex items-center gap-2 group" onclick="window.router.navigate('shop')">
                                Explore Gear <i class="ph ph-arrow-right text-xl group-hover:translate-x-2 transition-transform"></i>
                            </button>
                            <button class="glass text-white font-bold px-8 py-4 rounded-full hover:bg-white/10 transition-all flex items-center gap-2 group">
                                <i class="ph ph-play-circle text-2xl text-neon-purple group-hover:scale-110 transition-transform"></i> Watch Demo
                            </button>
                        </div>
                    </div>
                    <div class="relative h-[60vh] lg:h-[80vh] flex items-center justify-center animate-fade-in" style="animation-delay: 0.3s;">
                        <!-- Floating Hero Image -->
                        <div class="absolute inset-0 bg-neon-blue/20 blur-[120px] rounded-full"></div>
                        <img src="assets/headphones.png" alt="Hero Product" class="relative z-10 w-full max-w-lg object-contain animate-float drop-shadow-[0_20px_50px_rgba(0,240,255,0.3)] filter contrast-125">
                        
                        <!-- Floating Badges -->
                        <div class="glass absolute top-1/4 right-0 p-4 rounded-2xl animate-float" style="animation-delay: 1s;">
                            <div class="text-xs text-neon-blue font-bold mb-1">QUANTUM ANC</div>
                            <div class="text-sm font-medium">100% Noise Block</div>
                        </div>
                        <div class="glass absolute bottom-1/4 left-0 p-4 rounded-2xl animate-float" style="animation-delay: 2s;">
                            <div class="text-xs text-neon-purple font-bold mb-1">BATTERY</div>
                            <div class="text-sm font-medium">120h Life</div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Marquee -->
            <div class="w-full bg-neon-blue text-dark font-display font-black text-2xl py-3 overflow-hidden whitespace-nowrap transform -rotate-1 origin-left border-y border-dark">
                <div class="inline-block animate-[marquee_20s_linear_infinite]">
                    NEXUS // FUTURE TECH // NEXT GEN // CYBERNETIC // NEXUS // FUTURE TECH // NEXT GEN // CYBERNETIC // NEXUS // FUTURE TECH // NEXT GEN // CYBERNETIC // 
                </div>
            </div>

            <!-- Featured Showcase -->
            <section class="py-32 px-8 lg:px-16">
                <div class="max-w-7xl mx-auto">
                    <div class="flex justify-between items-end mb-16 reveal">
                        <div>
                            <h2 class="font-display text-4xl md:text-5xl font-bold mb-4">Trending Now</h2>
                            <p class="text-gray-400">The most sought-after tech this week.</p>
                        </div>
                        <button class="hidden md:flex items-center gap-2 text-neon-blue hover:text-white transition-colors" onclick="window.router.navigate('shop')">
                            View All <i class="ph ph-arrow-right"></i>
                        </button>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal" style="transition-delay: 0.2s;">
                        ${products.slice(0, 3).map(p => createProductCard(p)).join('')}
                    </div>
                </div>
            </section>
        `,
        init: () => {
            // Add custom marquee animation dynamically
            if (!document.getElementById('marquee-style')) {
                const style = document.createElement('style');
                style.id = 'marquee-style';
                style.textContent = `
                    @keyframes marquee {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(-50%); }
                    }
                `;
                document.head.appendChild(style);
            }
        }
    },

    shop: {
        render: () => `
            <section class="pt-32 pb-20 px-8 lg:px-16 min-h-screen">
                <div class="max-w-7xl mx-auto">
                    <!-- Header & Search -->
                    <div class="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 animate-fade-in">
                        <div>
                            <h1 class="font-display text-4xl md:text-6xl font-black mb-4">Gear Vault</h1>
                            <p class="text-gray-400 text-lg max-w-xl">Browse our entire collection of next-generation tech.</p>
                        </div>
                        <div class="w-full md:w-auto relative group">
                            <i class="ph ph-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-neon-blue transition-colors text-xl"></i>
                            <input type="text" id="search-input" placeholder="Search gear..." class="input-field w-full md:w-[300px] bg-white/5 border border-white/10 text-white rounded-full py-3 pl-12 pr-4 focus:outline-none focus:border-neon-blue focus:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all">
                        </div>
                    </div>

                    <!-- Filters -->
                    <div class="flex overflow-x-auto pb-4 mb-8 gap-4 scrollbar-hide animate-slide-up" style="animation-delay: 0.1s;">
                        ${categories.map(cat => `
                            <button class="category-btn whitespace-nowrap px-6 py-2 rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all ${cat.id === 'all' ? 'bg-white text-dark border-transparent font-bold' : ''}" data-category="${cat.id}">
                                ${cat.name}
                            </button>
                        `).join('')}
                    </div>

                    <!-- Product Grid -->
                    <div id="product-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 animate-slide-up" style="animation-delay: 0.2s;">
                        ${products.map(p => createProductCard(p)).join('')}
                    </div>
                </div>
            </section>
        `,
        init: () => {
            const searchInput = document.getElementById('search-input');
            const categoryBtns = document.querySelectorAll('.category-btn');
            const grid = document.getElementById('product-grid');
            
            let currentCat = 'all';
            let currentSearch = '';

            const renderGrid = () => {
                const filtered = products.filter(p => {
                    const matchCat = currentCat === 'all' || p.category === currentCat;
                    const matchSearch = p.name.toLowerCase().includes(currentSearch.toLowerCase());
                    return matchCat && matchSearch;
                });

                if (filtered.length === 0) {
                    grid.innerHTML = `
                        <div class="col-span-full py-20 text-center text-gray-500">
                            <i class="ph ph-ghost text-6xl mb-4 opacity-50"></i>
                            <h3 class="text-xl font-display">No gear found</h3>
                            <p>Try adjusting your search criteria.</p>
                        </div>
                    `;
                } else {
                    grid.innerHTML = filtered.map(p => createProductCard(p)).join('');
                    // Add subtle fade-in to newly rendered items
                    Array.from(grid.children).forEach((child, i) => {
                        child.style.opacity = '0';
                        child.style.animation = \`fadeIn 0.5s ease-out forwards \${i * 0.05}s\`;
                    });
                }
            };

            searchInput?.addEventListener('input', (e) => {
                currentSearch = e.target.value;
                renderGrid();
            });

            categoryBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    categoryBtns.forEach(b => {
                        b.className = "category-btn whitespace-nowrap px-6 py-2 rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all";
                    });
                    const target = e.target;
                    target.className = "category-btn whitespace-nowrap px-6 py-2 rounded-full border-transparent bg-white text-dark font-bold transition-all";
                    currentCat = target.dataset.category;
                    renderGrid();
                });
            });
        }
    },

    product: {
        render: (params) => {
            const product = products.find(p => p.id === params.id);
            if (!product) return '<div class="pt-32 text-center text-4xl font-display">Product not found</div>';

            return `
            <section class="pt-24 pb-20 px-8 lg:px-16 min-h-screen flex items-center">
                <div class="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    
                    <!-- Image Gallery -->
                    <div class="relative glass-card rounded-3xl p-12 aspect-square flex items-center justify-center group animate-scale-in">
                        <div class="absolute inset-0 bg-gradient-to-tr from-neon-blue/10 to-transparent rounded-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <img src="${product.image}" alt="${product.name}" class="w-full h-full object-contain relative z-10 filter drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-transform duration-700 group-hover:scale-110" id="main-product-img">
                        <div class="absolute top-6 left-6 flex flex-col gap-4 z-20">
                            <!-- Thumbnails (Mock) -->
                            <div class="w-16 h-16 glass rounded-xl cursor-pointer border border-neon-blue bg-white/5 flex items-center justify-center hover:bg-white/10"><img src="${product.image}" class="w-10 h-10 object-contain"></div>
                            <div class="w-16 h-16 glass rounded-xl cursor-pointer border border-white/10 bg-white/5 flex items-center justify-center hover:border-neon-purple"><i class="ph ph-cube text-2xl text-gray-400"></i></div>
                        </div>
                    </div>

                    <!-- Details -->
                    <div class="animate-fade-in" style="animation-delay: 0.2s;">
                        <div class="flex items-center gap-4 mb-4">
                            <span class="text-neon-blue uppercase tracking-widest text-sm font-bold">${categories.find(c=>c.id===product.category)?.name}</span>
                            ${product.isNew ? '<span class="bg-white/10 text-white px-2 py-0.5 rounded text-xs">New Release</span>' : ''}
                        </div>
                        <h1 class="font-display text-5xl md:text-6xl font-black mb-6">${product.name}</h1>
                        <p class="text-gray-400 text-lg mb-8 leading-relaxed">${product.description}</p>
                        
                        <div class="text-4xl font-bold text-white mb-8">$${product.price.toFixed(2)}</div>

                        <!-- Features -->
                        <div class="grid grid-cols-2 gap-4 mb-10">
                            ${product.features.map(f => `
                                <div class="flex items-center gap-3 text-sm text-gray-300 glass px-4 py-3 rounded-xl border border-white/5">
                                    <i class="ph-fill ph-check-circle text-neon-blue text-lg"></i>
                                    ${f}
                                </div>
                            `).join('')}
                        </div>

                        <!-- Actions -->
                        <div class="flex gap-4">
                            <button class="flex-1 btn-glow-blue bg-neon-blue text-dark font-bold text-lg py-5 rounded-2xl hover:bg-white transition-all flex items-center justify-center gap-3" onclick="window.addToCart(event, '${product.id}', true)">
                                <i class="ph ph-shopping-cart-simple text-2xl"></i> Add to Cart
                            </button>
                            <button class="w-16 h-16 glass rounded-2xl flex items-center justify-center text-gray-400 hover:text-neon-pink hover:border-neon-pink transition-all" onclick="window.toggleWishlistItem('${product.id}')">
                                <i class="ph ph-heart text-3xl"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </section>
            `;
        },
        init: () => {}
    },

    checkout: {
        render: () => `
            <section class="pt-32 pb-20 px-8 lg:px-16 min-h-screen max-w-4xl mx-auto animate-fade-in">
                <h1 class="font-display text-4xl font-black mb-10 text-center">Secure Checkout</h1>
                
                <!-- Progress Steps -->
                <div class="flex justify-between items-center mb-12 relative">
                    <div class="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-white/10 z-0 rounded-full"></div>
                    <div id="step-progress-bar" class="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-1 bg-neon-blue z-0 rounded-full transition-all duration-500"></div>
                    
                    <div class="step-item active flex flex-col items-center gap-2 relative z-10" data-step="1">
                        <div class="step-icon w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300">1</div>
                        <span class="text-sm font-medium">Details</span>
                    </div>
                    <div class="step-item flex flex-col items-center gap-2 relative z-10" data-step="2">
                        <div class="step-icon w-10 h-10 rounded-full bg-darker border border-white/20 text-gray-400 flex items-center justify-center font-bold transition-all duration-300">2</div>
                        <span class="text-sm text-gray-400">Shipping</span>
                    </div>
                    <div class="step-item flex flex-col items-center gap-2 relative z-10" data-step="3">
                        <div class="step-icon w-10 h-10 rounded-full bg-darker border border-white/20 text-gray-400 flex items-center justify-center font-bold transition-all duration-300">3</div>
                        <span class="text-sm text-gray-400">Payment</span>
                    </div>
                </div>

                <!-- Forms Container -->
                <div class="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden min-h-[400px]">
                    <!-- Step 1 -->
                    <div id="form-step-1" class="absolute inset-0 p-8 md:p-12 transition-all duration-500 transform translate-x-0 opacity-100">
                        <h2 class="text-2xl font-display font-bold mb-6">Personal Details</h2>
                        <div class="grid grid-cols-2 gap-6 mb-8">
                            <input type="text" placeholder="First Name" class="input-field w-full px-4 py-3 rounded-xl text-white">
                            <input type="text" placeholder="Last Name" class="input-field w-full px-4 py-3 rounded-xl text-white">
                            <input type="email" placeholder="Email Address" class="input-field w-full px-4 py-3 rounded-xl text-white col-span-2">
                        </div>
                        <button class="w-full bg-white text-dark font-bold py-4 rounded-xl hover:bg-neon-blue transition-colors flex justify-center items-center gap-2" onclick="window.nextStep(2)">
                            Continue to Shipping <i class="ph ph-arrow-right"></i>
                        </button>
                    </div>

                    <!-- Step 2 -->
                    <div id="form-step-2" class="absolute inset-0 p-8 md:p-12 transition-all duration-500 transform translate-x-full opacity-0 pointer-events-none">
                        <div class="flex items-center gap-4 mb-6">
                            <button class="text-gray-400 hover:text-white" onclick="window.nextStep(1)"><i class="ph ph-arrow-left text-xl"></i></button>
                            <h2 class="text-2xl font-display font-bold">Shipping Address</h2>
                        </div>
                        <div class="space-y-4 mb-8">
                            <input type="text" placeholder="Street Address" class="input-field w-full px-4 py-3 rounded-xl text-white">
                            <div class="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="City" class="input-field w-full px-4 py-3 rounded-xl text-white">
                                <input type="text" placeholder="Postal Code" class="input-field w-full px-4 py-3 rounded-xl text-white">
                            </div>
                        </div>
                        <button class="w-full bg-white text-dark font-bold py-4 rounded-xl hover:bg-neon-blue transition-colors flex justify-center items-center gap-2" onclick="window.nextStep(3)">
                            Continue to Payment <i class="ph ph-arrow-right"></i>
                        </button>
                    </div>

                    <!-- Step 3 -->
                    <div id="form-step-3" class="absolute inset-0 p-8 md:p-12 transition-all duration-500 transform translate-x-full opacity-0 pointer-events-none">
                        <div class="flex items-center gap-4 mb-6">
                            <button class="text-gray-400 hover:text-white" onclick="window.nextStep(2)"><i class="ph ph-arrow-left text-xl"></i></button>
                            <h2 class="text-2xl font-display font-bold">Payment Method</h2>
                        </div>
                        <div class="space-y-4 mb-8">
                            <div class="border border-neon-blue bg-neon-blue/5 rounded-xl p-4 flex items-center justify-between cursor-pointer">
                                <div class="flex items-center gap-3"><i class="ph ph-credit-card text-neon-blue text-2xl"></i> <span class="font-medium">Credit Card</span></div>
                                <div class="w-5 h-5 rounded-full border-2 border-neon-blue flex items-center justify-center"><div class="w-2.5 h-2.5 bg-neon-blue rounded-full"></div></div>
                            </div>
                            <input type="text" placeholder="Card Number" class="input-field w-full px-4 py-3 rounded-xl text-white font-mono">
                            <div class="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="MM/YY" class="input-field w-full px-4 py-3 rounded-xl text-white font-mono">
                                <input type="text" placeholder="CVC" class="input-field w-full px-4 py-3 rounded-xl text-white font-mono">
                            </div>
                        </div>
                        <button class="btn-glow-blue w-full bg-neon-blue text-dark font-bold py-4 rounded-xl hover:bg-white transition-colors flex justify-center items-center gap-2" onclick="alert('Order placed successfully!'); window.router.navigate('home');">
                            Pay Now <i class="ph ph-check-circle"></i>
                        </button>
                    </div>
                </div>
            </section>
        `,
        init: () => {
            window.nextStep = (step) => {
                const steps = [1, 2, 3];
                steps.forEach(s => {
                    const el = document.getElementById(`form-step-${s}`);
                    const iconItem = document.querySelector(`.step-item[data-step="${s}"]`);
                    const icon = iconItem.querySelector('.step-icon');
                    
                    if (s < step) {
                        el.style.transform = 'translateX(-100%)';
                        el.style.opacity = '0';
                        el.style.pointerEvents = 'none';
                        iconItem.classList.add('completed');
                        iconItem.classList.remove('active');
                    } else if (s === step) {
                        el.style.transform = 'translateX(0)';
                        el.style.opacity = '1';
                        el.style.pointerEvents = 'auto';
                        iconItem.classList.add('active');
                        iconItem.classList.remove('completed');
                    } else {
                        el.style.transform = 'translateX(100%)';
                        el.style.opacity = '0';
                        el.style.pointerEvents = 'none';
                        iconItem.classList.remove('active');
                        iconItem.classList.remove('completed');
                    }
                });
                
                // Update progress bar
                const bar = document.getElementById('step-progress-bar');
                if(step === 1) bar.style.width = '0%';
                if(step === 2) bar.style.width = '50%';
                if(step === 3) bar.style.width = '100%';
            };
        }
    },

    auth: {
        render: () => `
            <section class="pt-32 pb-20 px-8 min-h-screen flex justify-center items-center">
                <div class="glass-card w-full max-w-md rounded-3xl p-10 animate-scale-in">
                    <div class="text-center mb-10">
                        <i class="ph-fill ph-hexagon text-4xl text-neon-purple mb-4"></i>
                        <h1 class="font-display text-3xl font-bold mb-2">Welcome Back</h1>
                        <p class="text-gray-400 text-sm">Enter your credentials to access the nexus.</p>
                    </div>
                    
                    <form class="space-y-6" onsubmit="event.preventDefault(); window.router.navigate('home')">
                        <div class="relative group">
                            <i class="ph ph-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-neon-purple transition-colors"></i>
                            <input type="email" placeholder="Email" class="input-field w-full bg-white/5 border border-white/10 text-white rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-neon-purple transition-all" required>
                        </div>
                        <div class="relative group">
                            <i class="ph ph-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-neon-purple transition-colors"></i>
                            <input type="password" placeholder="Password" class="input-field w-full bg-white/5 border border-white/10 text-white rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-neon-purple transition-all" required>
                        </div>
                        
                        <div class="flex justify-between items-center text-sm">
                            <label class="flex items-center gap-2 cursor-pointer text-gray-400 hover:text-white transition-colors">
                                <input type="checkbox" class="rounded border-gray-600 bg-darker text-neon-purple focus:ring-neon-purple focus:ring-offset-dark"> Remember me
                            </label>
                            <a href="#" class="text-neon-purple hover:text-white transition-colors">Forgot Password?</a>
                        </div>
                        
                        <button type="submit" class="w-full bg-neon-purple text-white font-bold py-4 rounded-xl hover:bg-white hover:text-dark transition-all shadow-[0_0_15px_rgba(112,0,255,0.4)] hover:shadow-none mt-4">
                            Sign In
                        </button>
                    </form>
                    
                    <p class="mt-8 text-center text-sm text-gray-400">
                        Don't have an access key? <a href="#" class="text-white font-bold hover:text-neon-purple transition-colors">Register</a>
                    </p>
                </div>
            </section>
        `,
        init: () => {}
    }
};
