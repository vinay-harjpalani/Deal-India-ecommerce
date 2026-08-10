/* ============================================================
   DEAL INDIA — DATA
   Mock product, brand, and category dataset
   ============================================================ */

window.DI = window.DI || {};

DI.categories = [
  { 
    id: 'tv',        
    name: 'Televisions',      
    icon: '📺', 
    count: 48,
    desc: '4K Smart TVs, QLED, OLED & Home Audio Systems from top brands.',
    image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600&auto=format&fit=crop&q=80',
    tags: ['4K Smart', 'QLED', 'OLED', '65 inch+']
  },
  { 
    id: 'ac',        
    name: 'Air Conditioners',  
    icon: '❄️', 
    count: 36,
    desc: 'Inverter Split & Window ACs with energy savings & instant cooling.',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&auto=format&fit=crop&q=80',
    tags: ['5 Star', 'Split AC', 'Inverter', '1.5 Ton']
  },
  { 
    id: 'fridge',    
    name: 'Refrigerators',     
    icon: '🧊', 
    count: 29,
    desc: 'Single door, Double door & Side-by-Side frost-free refrigerators.',
    image: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=600&auto=format&fit=crop&q=80',
    tags: ['Double Door', 'Side-by-Side', 'Frost Free']
  },
  { 
    id: 'wm',        
    name: 'Washing Machines',  
    icon: '🫧', 
    count: 22,
    desc: 'Front Load, Top Load & Semi-Automatic smart washing machines.',
    image: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=600&auto=format&fit=crop&q=80',
    tags: ['Front Load', 'Top Load', 'Inverter Motor']
  },
  { 
    id: 'microwave', 
    name: 'Microwaves',        
    icon: '📡', 
    count: 18,
    desc: 'Convection, Solo & Grill microwave ovens for baking & grilling.',
    image: 'https://images.unsplash.com/photo-1574269909862-7e4d70ac3788?w=600&auto=format&fit=crop&q=80',
    tags: ['Convection', 'Solo', 'Grill', 'Touch Control']
  },
  { 
    id: 'geyser',    
    name: 'Geysers',           
    icon: '🔥', 
    count: 14,
    desc: 'Storage & Instant water heaters with glasslined tank protection.',
    image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=600&auto=format&fit=crop&q=80',
    tags: ['Storage 25L', 'Instant 3L', '5 Star Energy']
  },
];

DI.brands = [
  { id: 'samsung',    name: 'Samsung',    country: 'South Korea', founded: 1969, color: '#1428A0', textColor: '#fff', products: 24, marketShare: '28%' },
  { id: 'lg',         name: 'LG',         country: 'South Korea', founded: 1958, color: '#A50034', textColor: '#fff', products: 19, marketShare: '21%' },
  { id: 'voltas',     name: 'Voltas',     country: 'India',       founded: 1954, color: '#003087', textColor: '#fff', products: 12, marketShare: '15%' },
  { id: 'daikin',     name: 'Daikin',     country: 'Japan',       founded: 1924, color: '#005DAA', textColor: '#fff', products: 10, marketShare: '11%' },
  { id: 'whirlpool',  name: 'Whirlpool',  country: 'USA',         founded: 1911, color: '#003B71', textColor: '#fff', products: 8,  marketShare: '9%'  },
  { id: 'ifb',        name: 'IFB',        country: 'India',       founded: 1974, color: '#E40000', textColor: '#fff', products: 7,  marketShare: '7%'  },
];

DI.products = [
  {
    id: 'prod-001',
    name: 'Samsung Neo QLED 65" 4K Smart TV',
    brand: 'Samsung', brandId: 'samsung',
    category: 'tv', categoryName: 'Televisions',
    price: 144990, mrp: 199990,
    rating: 4.7, reviews: 312,
    image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600&auto=format&fit=crop&q=80',
    badge: 'Best Seller',
    badgeType: 'accent',
    specs: {
      'Screen Size': '65 inch',
      'Resolution': '4K UHD (3840×2160)',
      'Technology': 'Neo QLED',
      'Smart Platform': 'Tizen OS',
      'HDR': 'HDR10+',
      'Refresh Rate': '120Hz',
      'HDMI Ports': '4',
      'USB Ports': '2',
      'Energy Rating': '5 Star',
      'Warranty': '1 Year Comprehensive'
    },
    features: ['Quantum Matrix Technology', 'Neural Quantum Processor 4K', 'Motion Xcelerator 120Hz', 'Object Tracking Sound+'],
    inStock: true,
    emiStart: 6041,
    dealExpiry: null
  },
  {
    id: 'prod-002',
    name: 'Samsung Crystal 4K 43" UHD Smart TV',
    brand: 'Samsung', brandId: 'samsung',
    category: 'tv', categoryName: 'Televisions',
    price: 32990, mrp: 49990,
    rating: 4.5, reviews: 528,
    image: 'https://images.unsplash.com/photo-1601944177325-f8867652837f?w=600&auto=format&fit=crop&q=80',
    badge: '34% OFF',
    badgeType: 'danger',
    specs: {
      'Screen Size': '43 inch',
      'Resolution': '4K UHD',
      'Technology': 'Crystal Display',
      'Smart Platform': 'Tizen OS',
      'Refresh Rate': '60Hz',
      'HDMI Ports': '3',
      'Energy Rating': '4 Star',
      'Warranty': '1 Year'
    },
    features: ['Crystal Processor 4K', 'PurColor', 'Auto Low Latency Mode', 'Alexa Built-in'],
    inStock: true,
    emiStart: 1374,
    dealExpiry: Date.now() + 86400000 * 2
  },
  {
    id: 'prod-003',
    name: 'LG OLED C3 55" 4K Smart TV',
    brand: 'LG', brandId: 'lg',
    category: 'tv', categoryName: 'Televisions',
    price: 119990, mrp: 169990,
    rating: 4.9, reviews: 204,
    image: 'https://images.unsplash.com/photo-1585325701956-60dd9c8553bc?w=600&auto=format&fit=crop&q=80',
    badge: 'Premium',
    badgeType: 'dark',
    specs: {
      'Screen Size': '55 inch',
      'Resolution': '4K UHD',
      'Technology': 'OLED evo',
      'Smart Platform': 'webOS 23',
      'HDR': 'Dolby Vision IQ',
      'Refresh Rate': '120Hz',
      'HDMI Ports': '4',
      'Energy Rating': '5 Star',
      'Warranty': '2 Years'
    },
    features: ['α9 Gen6 AI Processor', 'Self-lit Pixels', 'Infinite Contrast', 'Dolby Atmos'],
    inStock: true,
    emiStart: 4999,
    dealExpiry: null
  },
  {
    id: 'prod-004',
    name: 'Voltas 1.5T 5 Star Inverter AC',
    brand: 'Voltas', brandId: 'voltas',
    category: 'ac', categoryName: 'Air Conditioners',
    price: 35990, mrp: 52000,
    rating: 4.3, reviews: 189,
    image: 'https://images.unsplash.com/photo-1614633833026-0ab205bc7e1a?w=600&auto=format&fit=crop&q=80',
    badge: '5 Star',
    badgeType: 'success',
    specs: {
      'Capacity': '1.5 Ton',
      'Energy Rating': '5 Star',
      'Inverter': 'Yes (Copper Coil)',
      'Cooling Mode': 'Auto, Cool, Fan, Dry',
      'Noise Level': '37 dB',
      'Warranty': '1+5 Year Compressor',
      'Anti-Dust Filter': 'Yes',
      'Wi-Fi': 'No'
    },
    features: ['Flexi-Cool 4-in-1', 'Heavy Duty Cooling (52°C)', 'Anti-dust Filter', 'PM 2.5 Filter'],
    inStock: true,
    emiStart: 1499,
    dealExpiry: Date.now() + 86400000 * 3
  },
  {
    id: 'prod-005',
    name: 'LG Dual Inverter 1.5T 5 Star Split AC',
    brand: 'LG', brandId: 'lg',
    category: 'ac', categoryName: 'Air Conditioners',
    price: 38990, mrp: 55000,
    rating: 4.6, reviews: 267,
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&auto=format&fit=crop&q=80',
    badge: 'Bestseller',
    badgeType: 'accent',
    specs: {
      'Capacity': '1.5 Ton',
      'Energy Rating': '5 Star',
      'Inverter': 'Dual Inverter',
      'Cooling Mode': 'AI Comfort Mode',
      'Noise Level': '21 dB',
      'Warranty': '10 Year Compressor',
      'Anti-Virus Protection': 'Yes',
      'Wi-Fi': 'Yes (ThinQ)'
    },
    features: ['Dual Inverter Compressor', 'AI Convertible 6-in-1', 'ThinQ Wi-Fi Control', 'Himalaya Cool'],
    inStock: true,
    emiStart: 1624,
    dealExpiry: null
  },
  {
    id: 'prod-006',
    name: 'Samsung 253L Double Door Frost Free Refrigerator',
    brand: 'Samsung', brandId: 'samsung',
    category: 'fridge', categoryName: 'Refrigerators',
    price: 27990, mrp: 38990,
    rating: 4.4, reviews: 156,
    image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=600&auto=format&fit=crop&q=80',
    badge: 'New',
    badgeType: 'accent',
    specs: {
      'Capacity': '253 Litre',
      'Type': 'Double Door Frost Free',
      'Energy Rating': '2 Star',
      'Compressor': 'Digital Inverter',
      'Warranty': '1+10 Year Compressor',
      'Stabilizer Free': 'Yes (100-300V)',
      'Colour': 'Camellia Purple / Silver'
    },
    features: ['Digital Inverter Technology', 'All-Around Cooling', 'SpaceMax Technology', 'Deodorizer'],
    inStock: true,
    emiStart: 1166,
    dealExpiry: null
  },
  {
    id: 'prod-007',
    name: 'Whirlpool 340L Triple Door Frost Free Refrigerator',
    brand: 'Whirlpool', brandId: 'whirlpool',
    category: 'fridge', categoryName: 'Refrigerators',
    price: 34990, mrp: 48000,
    rating: 4.3, reviews: 98,
    image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=600&auto=format&fit=crop&q=80',
    badge: null,
    badgeType: null,
    specs: {
      'Capacity': '340 Litre',
      'Type': 'Triple Door Side-by-Side',
      'Energy Rating': '3 Star',
      'Warranty': '1 Year + 10 Year Compressor',
      'Stabilizer Free': 'Yes'
    },
    features: ['6th Sense IntelliFresh Technology', 'Adaptive Intelligence', 'Zeolite Technology', 'Microblock'],
    inStock: true,
    emiStart: 1458,
    dealExpiry: null
  },
  {
    id: 'prod-008',
    name: 'LG 7kg FHD1207SWL Front Load Washing Machine',
    brand: 'LG', brandId: 'lg',
    category: 'wm', categoryName: 'Washing Machines',
    price: 39990, mrp: 55000,
    rating: 4.7, reviews: 341,
    image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=600&auto=format&fit=crop&q=80',
    badge: 'Top Rated',
    badgeType: 'accent',
    specs: {
      'Capacity': '7 kg',
      'Type': 'Front Load',
      'Energy Rating': '5 Star',
      'Speed': '1200 RPM',
      'Programs': '15 Wash Programs',
      'Warranty': '2+10 Year Motor'
    },
    features: ['AI DD Technology', 'Steam Wash', 'TurboWash 360°', '6 Motion DD'],
    inStock: true,
    emiStart: 1666,
    dealExpiry: Date.now() + 86400000
  },
  {
    id: 'prod-009',
    name: 'Samsung 8kg WW80T504DTT Fully Automatic Front Load',
    brand: 'Samsung', brandId: 'samsung',
    category: 'wm', categoryName: 'Washing Machines',
    price: 28990, mrp: 42000,
    rating: 4.4, reviews: 178,
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=600&auto=format&fit=crop&q=80',
    badge: '31% OFF',
    badgeType: 'danger',
    specs: {
      'Capacity': '8 kg',
      'Type': 'Front Load',
      'Energy Rating': '5 Star',
      'Speed': '1400 RPM',
      'Warranty': '1+5 Year Motor'
    },
    features: ['EcoBubble Technology', 'Digital Inverter Motor', 'Hygiene Steam', 'Smart Check'],
    inStock: true,
    emiStart: 1208,
    dealExpiry: null
  },
  {
    id: 'prod-010',
    name: 'IFB 30L Convection Microwave Oven',
    brand: 'IFB', brandId: 'ifb',
    category: 'microwave', categoryName: 'Microwaves',
    price: 9990, mrp: 15990,
    rating: 4.2, reviews: 89,
    image: 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=600&auto=format&fit=crop&q=80',
    badge: '37% OFF',
    badgeType: 'danger',
    specs: {
      'Capacity': '30 Litre',
      'Type': 'Convection',
      'Wattage': '800W',
      'Warranty': '1 Year + 3 Year Magnetron'
    },
    features: ['Multi-stage Cooking', '125 Auto-Cook Menus', 'Deodorizer', 'Child Lock'],
    inStock: true,
    emiStart: 416,
    dealExpiry: Date.now() + 86400000 * 1.5
  },
  {
    id: 'prod-011',
    name: 'Daikin 1T FTKF35U 5 Star Inverter Split AC',
    brand: 'Daikin', brandId: 'daikin',
    category: 'ac', categoryName: 'Air Conditioners',
    price: 31990, mrp: 45000,
    rating: 4.5, reviews: 134,
    image: 'https://images.unsplash.com/photo-1527324688151-0e627063f2b1?w=600&auto=format&fit=crop&q=80',
    badge: null,
    badgeType: null,
    specs: {
      'Capacity': '1 Ton',
      'Energy Rating': '5 Star',
      'Inverter': 'Yes',
      'Refrigerant': 'R-32',
      'Warranty': '1+5+10 Year'
    },
    features: ['Streamer Air Purification', 'Coanda Airflow', 'PM 2.5 Filter', 'R-32 Eco Refrigerant'],
    inStock: true,
    emiStart: 1333,
    dealExpiry: null
  },
  {
    id: 'prod-012',
    name: 'Bajaj 15L Caldia Storage Geyser',
    brand: 'Bajaj', brandId: 'bajaj',
    category: 'geyser', categoryName: 'Geysers',
    price: 7490, mrp: 10990,
    rating: 4.1, reviews: 67,
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&auto=format&fit=crop&q=80',
    badge: null,
    badgeType: null,
    specs: {
      'Capacity': '15 Litre',
      'Type': 'Storage',
      'Wattage': '2000W',
      'Warranty': '2 Year + 5 Year Tank'
    },
    features: ['Titanium Armour Technology', 'Anti-corrosion Anode Rod', 'Multi-functional Safety Valve'],
    inStock: true,
    emiStart: 312,
    dealExpiry: Date.now() + 86400000 * 4
  },
];

// ─── Helpers ───────────────────────────────────────────
DI.formatPrice = (n) => '₹' + n.toLocaleString('en-IN');

DI.getDiscount = (price, mrp) => Math.round((1 - price / mrp) * 100);

DI.getStars = (rating) => {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '<i class="bi bi-star-fill"></i>'.repeat(full)
       + (half ? '<i class="bi bi-star-half"></i>' : '')
       + '<i class="bi bi-star"></i>'.repeat(empty);
};

DI.getDealsProducts = () => DI.products.filter(p => p.dealExpiry && p.dealExpiry > Date.now());

DI.getProductById = (id) => DI.products.find(p => p.id === id);

DI.getProductsByCategory = (catId) => DI.products.filter(p => p.category === catId);

DI.getBestSellers = () => DI.products.filter(p => p.reviews >= 150).sort((a,b) => b.reviews - a.reviews);

DI.technicians = [
  { id: 't1', name: 'Rajesh Kumar', initials: 'RK', specs: ['TV', 'AC', 'Refrigerator'], rating: 4.8, reviews: 214, area: 'Hiran Magri', available: true, exp: '8 years', phone: '+91 98290 10001' },
  { id: 't2', name: 'Suresh Meena', initials: 'SM', specs: ['AC', 'Washing Machine'], rating: 4.6, reviews: 178, area: 'Pratap Nagar', available: true, exp: '5 years', phone: '+91 98290 10002' },
  { id: 't3', name: 'Amit Sharma', initials: 'AS', specs: ['TV', 'Microwave', 'Geyser'], rating: 4.7, reviews: 143, area: 'Udaipole', available: false, exp: '6 years', phone: '+91 98290 10003' },
  { id: 't4', name: 'Vinod Patel', initials: 'VP', specs: ['Refrigerator', 'AC'], rating: 4.5, reviews: 98, area: 'Badi', available: true, exp: '4 years', phone: '+91 98290 10004' },
  { id: 't5', name: 'Deepak Singh', initials: 'DS', specs: ['Washing Machine', 'Geyser'], rating: 4.4, reviews: 76, area: 'Sector 11', available: true, exp: '3 years', phone: '+91 98290 10005' },
  { id: 't6', name: 'Pradeep Gupta', initials: 'PG', specs: ['TV', 'AC', 'Microwave'], rating: 4.9, reviews: 261, area: 'Ambamata', available: false, exp: '10 years', phone: '+91 98290 10006' },
];
