export const categories = [
    { id: 'all', name: 'All Gear' },
    { id: 'audio', name: 'Neural Audio' },
    { id: 'wearables', name: 'Cyber Wearables' },
    { id: 'footwear', name: 'Anti-Grav Kicks' }
];

export const products = [
    {
        id: 'p1',
        name: 'Nexus Echo Pro',
        category: 'audio',
        price: 349.99,
        image: 'assets/headphones.png',
        description: 'Immersive neural-linked audio experience with active quantum noise cancellation.',
        features: ['Neural Link Sync', 'Quantum ANC', '120h Battery', 'Holographic Controls'],
        isNew: true,
        tag: 'Best Seller'
    },
    {
        id: 'p2',
        name: 'Aero-Stride V2',
        category: 'footwear',
        price: 289.00,
        image: 'assets/sneaker.png',
        description: 'Next-generation footwear with anti-gravity soles and adaptive fit mesh.',
        features: ['Anti-Grav Soles', 'Auto-Lacing', 'Temp Control', 'Impact Absorption'],
        isNew: true,
        tag: 'Trending'
    },
    {
        id: 'p3',
        name: 'Omni-Watch X',
        category: 'wearables',
        price: 499.50,
        image: 'assets/watch.png',
        description: 'Titanium-forged smartwatch featuring a volumetric holographic projection display.',
        features: ['Holo-Display', 'Bio-Metric Scanner', 'Titanium Band', 'Solar Charge'],
        isNew: false,
        tag: ''
    },
    {
        id: 'p4',
        name: 'Sonic-Buds Nano',
        category: 'audio',
        price: 159.99,
        image: 'assets/headphones.png', /* Reusing image for placeholder */
        description: 'Micro-sized earbuds delivering macro sound through bone-conduction tech.',
        features: ['Bone-Conduction', 'Invisible Fit', 'Waterproof', 'Voice AI'],
        isNew: false,
        tag: ''
    },
    {
        id: 'p5',
        name: 'Velocity Runners',
        category: 'footwear',
        price: 210.00,
        image: 'assets/sneaker.png',
        description: 'Designed for speed with kinetic energy return modules.',
        features: ['Kinetic Return', 'Ultra-Lightweight', 'Breathable', 'Neon Accents'],
        isNew: false,
        tag: ''
    },
    {
        id: 'p6',
        name: 'Pulse Tracker',
        category: 'wearables',
        price: 120.00,
        image: 'assets/watch.png',
        description: 'Minimalist band that tracks complete physiological data in real-time.',
        features: ['Vital Signs', 'Sleep Analysis', 'Minimalist Design', '7-day Battery'],
        isNew: true,
        tag: 'New'
    }
];
