export const products = [
  {
    id: 1,
    name: "NeuroLink Pro X",
    category: "wearables",
    price: 2999.99,
    image: "https://images.unsplash.com/photo-1617043786394-f977fa12eddf?w=800&q=80",
    description: "Next-gen neural interface device with AI-powered thought recognition and seamless device integration.",
    features: ["Neural Integration", "AI Assistant", "24h Battery", "Wireless Charging"],
    rating: 4.9,
    stock: 15,
    badge: "NEW"
  },
  {
    id: 2,
    name: "HoloDisplay 8K",
    category: "displays",
    price: 4599.99,
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800&q=80",
    description: "Holographic display with 8K resolution, featuring gesture controls and spatial audio integration.",
    features: ["8K Resolution", "Gesture Control", "3D Holographic", "AR Compatible"],
    rating: 4.8,
    stock: 8,
    badge: "TRENDING"
  },
  {
    id: 3,
    name: "Quantum Earbuds",
    category: "audio",
    price: 899.99,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
    description: "Revolutionary earbuds with quantum audio processing for unprecedented sound clarity and spatial awareness.",
    features: ["Quantum Audio", "ANC Pro", "48h Battery", "Spatial Audio"],
    rating: 4.7,
    stock: 42,
    badge: ""
  },
  {
    id: 4,
    name: "SmartGlass Vision",
    category: "wearables",
    price: 1799.99,
    image: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=800&q=80",
    description: "AR smart glasses with real-time translation, navigation, and biometric monitoring capabilities.",
    features: ["AR Display", "Real-time Translation", "Health Monitoring", "Voice Control"],
    rating: 4.6,
    stock: 23,
    badge: "TRENDING"
  },
  {
    id: 5,
    name: "Nano Drone Elite",
    category: "drones",
    price: 3299.99,
    image: "https://images.unsplash.com/photo-1508444845599-5c89863b1c44?w=800&q=80",
    description: "Ultra-compact autonomous drone with AI obstacle avoidance and 8K video recording capabilities.",
    features: ["8K Recording", "AI Navigation", "60min Flight", "Foldable Design"],
    rating: 4.9,
    stock: 12,
    badge: "NEW"
  },
  {
    id: 6,
    name: "Fusion Power Bank",
    category: "accessories",
    price: 499.99,
    image: "https://images.unsplash.com/photo-1609592043337-c7c87c5134c4?w=800&q=80",
    description: "Compact fusion-powered battery pack with wireless charging for all your devices. Lasts for months.",
    features: ["100,000mAh", "Wireless Charging", "Fast Charge", "Solar Panel"],
    rating: 4.8,
    stock: 67,
    badge: ""
  },
  {
    id: 7,
    name: "CyberWatch Ultra",
    category: "wearables",
    price: 1299.99,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80",
    description: "Advanced smartwatch with holographic display, health AI, and seamless ecosystem integration.",
    features: ["Holographic UI", "Health AI", "7-day Battery", "Waterproof"],
    rating: 4.7,
    stock: 31,
    badge: "BEST SELLER"
  },
  {
    id: 8,
    name: "VR Infinity Pro",
    category: "vr",
    price: 2499.99,
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80",
    description: "Professional VR headset with eye-tracking, haptic feedback, and photorealistic 16K displays.",
    features: ["16K Display", "Eye Tracking", "Haptic Feedback", "Wireless"],
    rating: 4.9,
    stock: 19,
    badge: "TRENDING"
  },
  {
    id: 9,
    name: "AI Smart Hub",
    category: "smart-home",
    price: 799.99,
    image: "https://images.unsplash.com/photo-1558089687-421c0e6f5a70?w=800&q=80",
    description: "Central AI hub for your smart home with voice control, automation, and predictive learning.",
    features: ["AI Learning", "Voice Control", "Home Automation", "Security"],
    rating: 4.8,
    stock: 45,
    badge: ""
  },
  {
    id: 10,
    name: "ProGamer Mouse X",
    category: "gaming",
    price: 349.99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80",
    description: "Professional gaming mouse with adaptive weight system and AI-powered aim enhancement.",
    features: ["AI Aim Assist", "Adaptive Weight", "RGB Lighting", "Wireless"],
    rating: 4.7,
    stock: 89,
    badge: "BEST SELLER"
  },
  {
    id: 11,
    name: "HyperKeyboard Pro",
    category: "gaming",
    price: 599.99,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80",
    description: "Mechanical keyboard with customizable holographic keys and tactile feedback adjustment.",
    features: ["Holographic Keys", "Mechanical", "Customizable", "RGB Effects"],
    rating: 4.8,
    stock: 53,
    badge: ""
  },
  {
    id: 12,
    name: "Solar Charging Pad",
    category: "accessories",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=800&q=80",
    description: "Wireless charging pad with integrated solar panels for sustainable, cord-free charging.",
    features: ["Solar Powered", "3-Device Charging", "Fast Charge", "Eco-Friendly"],
    rating: 4.6,
    stock: 71,
    badge: "ECO"
  }
];

export const categories = [
  { id: 'all', name: 'All Products', icon: '🌐' },
  { id: 'wearables', name: 'Wearables', icon: '⌚' },
  { id: 'displays', name: 'Displays', icon: '🖥️' },
  { id: 'audio', name: 'Audio', icon: '🎧' },
  { id: 'drones', name: 'Drones', icon: '🚁' },
  { id: 'vr', name: 'Virtual Reality', icon: '🥽' },
  { id: 'gaming', name: 'Gaming', icon: '🎮' },
  { id: 'smart-home', name: 'Smart Home', icon: '🏠' },
  { id: 'accessories', name: 'Accessories', icon: '🔌' }
];


