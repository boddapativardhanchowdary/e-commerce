// ============================================================
// TYPES
// ============================================================

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviews: number;
  category: string;
  brand: string;
  condition: 'new' | 'used' | 'refurbished';
  images: string[];
  sellerId: string;
  sellerName: string;
  sellerRating: number;
  stock: number;
  tags: string[];
  specifications: Record<string, string>;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  role: 'buyer' | 'seller';
  address: Address;
  joinedAt: string;
}

export interface Seller extends User {
  storeName: string;
  storeDescription: string;
  totalProducts: number;
  totalSales: number;
  revenue: number;
  rating: number;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  productId: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  helpful: number;
  verified: boolean;
}

export interface Order {
  id: string;
  buyerId: string;
  buyerName: string;
  products: OrderItem[];
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  shippingAddress: Address;
  paymentMethod: string;
  createdAt: string;
  estimatedDelivery: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  sellerId: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
  productCount: number;
  color: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: string;
  read: boolean;
}

// ============================================================
// DUMMY PRODUCTS
// ============================================================

export const DUMMY_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Apple iPhone 15 Pro Max',
    description: 'The most powerful iPhone ever. With the groundbreaking A17 Pro chip, a customizable Action button, and the most capable iPhone camera system ever.',
    price: 1099,
    originalPrice: 1299,
    discount: 15,
    rating: 4.8,
    reviews: 2847,
    category: 'Electronics',
    brand: 'Apple',
    condition: 'new',
    images: [
      'https://images.unsplash.com/photo-1696446702183-cbd0b4c4afb9?w=600&q=80',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80',
    ],
    sellerId: 's1',
    sellerName: 'TechHub Store',
    sellerRating: 4.9,
    stock: 50,
    tags: ['smartphone', 'apple', '5G', 'camera'],
    specifications: {
      'Display': '6.7-inch Super Retina XDR',
      'Chip': 'A17 Pro',
      'Storage': '256GB',
      'Camera': '48MP Main + 12MP Ultra Wide',
      'Battery': '4422 mAh',
    },
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    createdAt: '2024-01-15',
  },
  {
    id: 'p2',
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Meet Galaxy AI — your intelligent companion for communication, productivity, and creativity. The Galaxy S24 Ultra raises the bar again.',
    price: 1199,
    originalPrice: 1399,
    discount: 14,
    rating: 4.7,
    reviews: 1923,
    category: 'Electronics',
    brand: 'Samsung',
    condition: 'new',
    images: [
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80',
      'https://images.unsplash.com/photo-1546016366-bf5b09b49e95?w=600&q=80',
    ],
    sellerId: 's2',
    sellerName: 'Galaxy World',
    sellerRating: 4.7,
    stock: 35,
    tags: ['smartphone', 'samsung', '5G', 'S-Pen'],
    specifications: {
      'Display': '6.8-inch Dynamic AMOLED',
      'Chip': 'Snapdragon 8 Gen 3',
      'Storage': '256GB',
      'Camera': '200MP Main',
      'Battery': '5000 mAh',
    },
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    createdAt: '2024-01-20',
  },
  {
    id: 'p3',
    name: 'Sony WH-1000XM5 Headphones',
    description: 'Industry-leading noise canceling with two chips and eight microphones. Up to 30-hour battery life with quick charge.',
    price: 279,
    originalPrice: 399,
    discount: 30,
    rating: 4.9,
    reviews: 4521,
    category: 'Electronics',
    brand: 'Sony',
    condition: 'new',
    images: [
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80',
    ],
    sellerId: 's3',
    sellerName: 'AudioZone',
    sellerRating: 4.8,
    stock: 100,
    tags: ['headphones', 'noise-canceling', 'wireless', 'sony'],
    specifications: {
      'Type': 'Over-ear',
      'Driver': '30mm',
      'Battery': '30 hours',
      'Connectivity': 'Bluetooth 5.2',
      'Weight': '250g',
    },
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    createdAt: '2023-11-10',
  },
  {
    id: 'p4',
    name: 'MacBook Pro 16" M3 Max',
    description: 'MacBook Pro featuring the M3 Max chip with a 16-core CPU and 40-core GPU for extraordinary performance in professional workflows.',
    price: 2499,
    originalPrice: 2799,
    discount: 11,
    rating: 4.9,
    reviews: 1200,
    category: 'Electronics',
    brand: 'Apple',
    condition: 'new',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&q=80',
    ],
    sellerId: 's1',
    sellerName: 'TechHub Store',
    sellerRating: 4.9,
    stock: 20,
    tags: ['laptop', 'apple', 'macbook', 'pro'],
    specifications: {
      'Display': '16.2-inch Liquid Retina XDR',
      'Chip': 'Apple M3 Max',
      'RAM': '48GB',
      'Storage': '1TB SSD',
      'Battery': '22 hours',
    },
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    createdAt: '2024-02-01',
  },
  {
    id: 'p5',
    name: 'Nike Air Jordan 1 Retro High',
    description: "The Air Jordan 1 Retro High OG honors the legacy of the Air Jordan 1 with premium materials and authentic '85 construction details.",
    price: 170,
    originalPrice: 210,
    discount: 19,
    rating: 4.6,
    reviews: 3890,
    category: 'Fashion',
    brand: 'Nike',
    condition: 'new',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      'https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=600&q=80',
    ],
    sellerId: 's4',
    sellerName: 'Sneaker Palace',
    sellerRating: 4.6,
    stock: 80,
    tags: ['shoes', 'nike', 'jordan', 'sneakers'],
    specifications: {
      'Material': 'Leather upper',
      'Sole': 'Rubber',
      'Closure': 'Lace-up',
      'Fit': 'True to size',
    },
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    createdAt: '2023-09-15',
  },
  {
    id: 'p6',
    name: 'Dyson V15 Detect Vacuum',
    description: "Dyson's most powerful cordless vacuum with laser dust detection, intelligent suction that auto-adapts to the floor type.",
    price: 649,
    originalPrice: 749,
    discount: 13,
    rating: 4.7,
    reviews: 2100,
    category: 'Home & Garden',
    brand: 'Dyson',
    condition: 'new',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    ],
    sellerId: 's5',
    sellerName: 'HomeEssentials',
    sellerRating: 4.5,
    stock: 45,
    tags: ['vacuum', 'cordless', 'dyson', 'home'],
    specifications: {
      'Motor': '240 AW suction',
      'Battery': '60 min run time',
      'Weight': '3.1 kg',
      'Filtration': 'HEPA',
    },
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    createdAt: '2023-08-20',
  },
  {
    id: 'p7',
    name: 'Vintage Levi\'s 501 Jeans',
    description: 'Authentic vintage Levi\'s 501 jeans from the 1990s. Great condition with natural fading. Classic American denim at its finest.',
    price: 89,
    originalPrice: 89,
    discount: 0,
    rating: 4.4,
    reviews: 567,
    category: 'Fashion',
    brand: 'Levi\'s',
    condition: 'used',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
    ],
    sellerId: 's6',
    sellerName: 'VintageThreads',
    sellerRating: 4.3,
    stock: 1,
    tags: ['jeans', 'vintage', 'levis', 'denim', 'second-hand'],
    specifications: {
      'Size': '32x30',
      'Material': '100% Cotton',
      'Era': '1990s',
      'Condition': 'Good - Natural wear',
    },
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: false,
    createdAt: '2024-01-05',
  },
  {
    id: 'p8',
    name: 'iPad Pro 12.9" M2 (Refurbished)',
    description: 'Apple-certified refurbished iPad Pro with M2 chip. Comes with 1-year warranty. Perfect condition.',
    price: 799,
    originalPrice: 1099,
    discount: 27,
    rating: 4.8,
    reviews: 345,
    category: 'Electronics',
    brand: 'Apple',
    condition: 'refurbished',
    images: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80',
    ],
    sellerId: 's7',
    sellerName: 'CertifiedRefurb',
    sellerRating: 4.8,
    stock: 15,
    tags: ['ipad', 'apple', 'tablet', 'refurbished'],
    specifications: {
      'Display': '12.9-inch Liquid Retina XDR',
      'Chip': 'Apple M2',
      'Storage': '256GB',
      'Connectivity': 'Wi-Fi + Cellular',
    },
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: false,
    createdAt: '2024-01-28',
  },
  {
    id: 'p9',
    name: 'Adidas Ultraboost 23',
    description: 'Crafted for runners who want maximum comfort. The Ultraboost 23 delivers incredible energy return and a sock-like fit.',
    price: 149,
    originalPrice: 190,
    discount: 22,
    rating: 4.5,
    reviews: 2890,
    category: 'Sports',
    brand: 'Adidas',
    condition: 'new',
    images: [
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80',
    ],
    sellerId: 's4',
    sellerName: 'Sneaker Palace',
    sellerRating: 4.6,
    stock: 60,
    tags: ['shoes', 'adidas', 'running', 'sport'],
    specifications: {
      'Upper': 'Primeknit+',
      'Midsole': 'Boost',
      'Outsole': 'Continental Rubber',
    },
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    createdAt: '2024-02-10',
  },
  {
    id: 'p10',
    name: 'Canon EOS R5 Mirrorless Camera',
    description: 'A professional powerhouse with a full-frame 45 Megapixel CMOS sensor, 8K RAW video, and the world\'s best autofocus.',
    price: 3299,
    originalPrice: 3899,
    discount: 15,
    rating: 4.9,
    reviews: 876,
    category: 'Electronics',
    brand: 'Canon',
    condition: 'new',
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80',
    ],
    sellerId: 's8',
    sellerName: 'ProCamera Shop',
    sellerRating: 4.7,
    stock: 10,
    tags: ['camera', 'canon', 'mirrorless', 'professional'],
    specifications: {
      'Sensor': '45MP Full-Frame CMOS',
      'Video': '8K RAW at 29.97fps',
      'AF Points': '1053',
      'Battery Life': '320 shots',
    },
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: false,
    createdAt: '2023-10-05',
  },
  {
    id: 'p11',
    name: 'Luxury Leather Tote Bag',
    description: 'Handcrafted full-grain leather tote bag. Spacious interior with multiple pockets. Perfect for work or weekend.',
    price: 299,
    originalPrice: 450,
    discount: 34,
    rating: 4.6,
    reviews: 1230,
    category: 'Fashion',
    brand: 'LuxCraft',
    condition: 'new',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
    ],
    sellerId: 's9',
    sellerName: 'LuxFashion',
    sellerRating: 4.7,
    stock: 30,
    tags: ['bag', 'leather', 'tote', 'luxury'],
    specifications: {
      'Material': 'Full-Grain Leather',
      'Dimensions': '16" x 12" x 6"',
      'Pockets': '3 internal, 1 external',
    },
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    createdAt: '2023-12-01',
  },
  {
    id: 'p12',
    name: 'PlayStation 5 Console',
    description: 'Experience a new generation of gaming with the PlayStation 5. Ultra-high speed SSD, haptic feedback, and 4K gaming.',
    price: 499,
    originalPrice: 499,
    discount: 0,
    rating: 4.8,
    reviews: 8920,
    category: 'Electronics',
    brand: 'Sony',
    condition: 'new',
    images: [
      'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=600&q=80',
    ],
    sellerId: 's2',
    sellerName: 'Galaxy World',
    sellerRating: 4.7,
    stock: 5,
    tags: ['gaming', 'sony', 'console', 'ps5'],
    specifications: {
      'CPU': 'AMD Zen 2 8-core',
      'GPU': 'AMD RDNA 2 10.28 TFlops',
      'Storage': '825GB SSD',
      'RAM': '16GB GDDR6',
    },
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    createdAt: '2023-07-15',
  },
];

// ============================================================
// DUMMY CATEGORIES
// ============================================================

export const DUMMY_CATEGORIES: Category[] = [
  { id: 'c1', name: 'Electronics', icon: '📱', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80', productCount: 1240, color: '#6366f1' },
  { id: 'c2', name: 'Fashion', icon: '👗', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80', productCount: 3420, color: '#ec4899' },
  { id: 'c3', name: 'Home & Garden', icon: '🏠', image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400&q=80', productCount: 890, color: '#10b981' },
  { id: 'c4', name: 'Sports', icon: '⚽', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=80', productCount: 654, color: '#f59e0b' },
  { id: 'c5', name: 'Books', icon: '📚', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80', productCount: 2100, color: '#8b5cf6' },
  { id: 'c6', name: 'Toys', icon: '🧸', image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&q=80', productCount: 430, color: '#ef4444' },
  { id: 'c7', name: 'Beauty', icon: '💄', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&q=80', productCount: 780, color: '#f97316' },
  { id: 'c8', name: 'Automotive', icon: '🚗', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&q=80', productCount: 320, color: '#06b6d4' },
];

// ============================================================
// DUMMY REVIEWS
// ============================================================

export const DUMMY_REVIEWS: Review[] = [
  {
    id: 'r1',
    userId: 'u1',
    userName: 'Sarah Johnson',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    productId: 'p1',
    rating: 5,
    title: 'Absolutely Amazing Product!',
    comment: 'I\'ve been using this for 3 weeks now and it has completely transformed my experience. The quality is outstanding and it exceeded all my expectations. Highly recommend to everyone!',
    date: '2024-02-15',
    helpful: 45,
    verified: true,
  },
  {
    id: 'r2',
    userId: 'u2',
    userName: 'Michael Chen',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    productId: 'p1',
    rating: 4,
    title: 'Great value for money',
    comment: 'Really impressed with the build quality and performance. Shipping was fast and packaging was excellent. Minor issue with the setup but customer support resolved it quickly.',
    date: '2024-02-10',
    helpful: 32,
    verified: true,
  },
  {
    id: 'r3',
    userId: 'u3',
    userName: 'Emma Davis',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    productId: 'p2',
    rating: 5,
    title: 'Best purchase I\'ve made this year!',
    comment: 'This product is worth every penny. The premium feel and exceptional quality make it stand out from the competition. Will definitely buy again!',
    date: '2024-01-28',
    helpful: 78,
    verified: true,
  },
  {
    id: 'r4',
    userId: 'u4',
    userName: 'James Wilson',
    userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
    productId: 'p3',
    rating: 5,
    title: 'Game changer!',
    comment: 'The noise canceling is absolutely incredible. I work from home and this has been a total game changer. Battery life is amazing too!',
    date: '2024-01-20',
    helpful: 56,
    verified: true,
  },
];

// ============================================================
// DUMMY USER
// ============================================================

export const DUMMY_BUYER: User = {
  id: 'u1',
  name: 'Alex Johnson',
  email: 'alex.johnson@email.com',
  phone: '+1 (555) 234-5678',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80',
  role: 'buyer',
  address: {
    street: '123 Main Street, Apt 4B',
    city: 'San Francisco',
    state: 'California',
    country: 'United States',
    zipCode: '94105',
  },
  joinedAt: '2023-06-15',
};

export const DUMMY_SELLER: Seller = {
  id: 's1',
  name: 'Jordan Smith',
  email: 'jordan.smith@techstore.com',
  phone: '+1 (555) 987-6543',
  avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80',
  role: 'seller',
  storeName: 'TechHub Store',
  storeDescription: 'Premium electronics and gadgets at unbeatable prices.',
  totalProducts: 48,
  totalSales: 1247,
  revenue: 184320,
  rating: 4.9,
  address: {
    street: '456 Tech Avenue',
    city: 'Austin',
    state: 'Texas',
    country: 'United States',
    zipCode: '78701',
  },
  joinedAt: '2022-03-10',
};

// ============================================================
// DUMMY ORDERS
// ============================================================

export const DUMMY_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    buyerId: 'u1',
    buyerName: 'Alex Johnson',
    products: [
      { productId: 'p1', productName: 'Apple iPhone 15 Pro Max', productImage: 'https://images.unsplash.com/photo-1696446702183-cbd0b4c4afb9?w=200&q=80', price: 1099, quantity: 1, sellerId: 's1' },
    ],
    status: 'delivered',
    total: 1099,
    shippingAddress: DUMMY_BUYER.address,
    paymentMethod: 'Visa •••• 4242',
    createdAt: '2024-01-10',
    estimatedDelivery: '2024-01-15',
  },
  {
    id: 'ORD-002',
    buyerId: 'u1',
    buyerName: 'Alex Johnson',
    products: [
      { productId: 'p3', productName: 'Sony WH-1000XM5 Headphones', productImage: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=200&q=80', price: 279, quantity: 1, sellerId: 's3' },
      { productId: 'p5', productName: 'Nike Air Jordan 1', productImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=80', price: 170, quantity: 1, sellerId: 's4' },
    ],
    status: 'shipped',
    total: 449,
    shippingAddress: DUMMY_BUYER.address,
    paymentMethod: 'Mastercard •••• 8823',
    createdAt: '2024-02-05',
    estimatedDelivery: '2024-02-12',
  },
  {
    id: 'ORD-003',
    buyerId: 'u1',
    buyerName: 'Alex Johnson',
    products: [
      { productId: 'p9', productName: 'Adidas Ultraboost 23', productImage: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=200&q=80', price: 149, quantity: 2, sellerId: 's4' },
    ],
    status: 'pending',
    total: 298,
    shippingAddress: DUMMY_BUYER.address,
    paymentMethod: 'PayPal',
    createdAt: '2024-02-14',
    estimatedDelivery: '2024-02-21',
  },
];

// ============================================================
// HERO SLIDES
// ============================================================

export const HERO_SLIDES = [
  {
    id: 1,
    title: 'Next-Gen Tech',
    subtitle: 'Discover Tomorrow',
    description: 'Explore the latest iPhones, MacBooks, and premium gadgets at unbeatable prices.',
    cta: 'Shop Electronics',
    href: '/buyer/categories?cat=electronics',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&q=80',
    gradient: 'from-indigo-900 via-purple-900 to-slate-900',
    badge: 'New Arrivals',
  },
  {
    id: 2,
    title: 'Fashion Forward',
    subtitle: 'Define Your Style',
    description: 'Premium brands, trending styles, and exclusive collections for every occasion.',
    cta: 'Shop Fashion',
    href: '/buyer/categories?cat=fashion',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&q=80',
    gradient: 'from-pink-900 via-rose-900 to-slate-900',
    badge: 'Trending Now',
  },
  {
    id: 3,
    title: 'Second-Hand Gems',
    subtitle: 'Shop Sustainably',
    description: 'Find incredible deals on pre-loved items. Save money. Save the planet.',
    cta: 'Explore Pre-Loved',
    href: '/buyer/products?condition=used',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
    gradient: 'from-emerald-900 via-teal-900 to-slate-900',
    badge: 'Best Deals',
  },
];

// ============================================================
// SELLER RECENT ACTIVITY
// ============================================================

export const RECENT_ACTIVITY = [
  { id: 1, type: 'order', message: 'New order #ORD-1247 received for iPhone 15 Pro Max', time: '2 min ago', icon: '🛒' },
  { id: 2, type: 'review', message: 'Sarah J. left a 5-star review on Sony Headphones', time: '15 min ago', icon: '⭐' },
  { id: 3, type: 'sale', message: 'MacBook Pro sold to Mike Chen — $2,499', time: '1 hour ago', icon: '💰' },
  { id: 4, type: 'stock', message: 'PlayStation 5 stock running low (5 remaining)', time: '3 hours ago', icon: '⚠️' },
  { id: 5, type: 'message', message: 'New message from Emma D. about shipping options', time: '5 hours ago', icon: '💬' },
];

// ============================================================
// TESTIMONIALS
// ============================================================

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah Thompson',
    role: 'Verified Buyer',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    rating: 5,
    comment: 'ShopVerse completely changed how I shop online. The interface is beautiful, delivery is lightning fast, and the product quality always matches the description. 10/10!',
  },
  {
    id: 2,
    name: 'Michael Rodriguez',
    role: 'Power Seller',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    rating: 5,
    comment: 'As a seller, the dashboard tools are incredibly powerful. My sales have grown 3x since I joined ShopVerse. The analytics help me make smart inventory decisions.',
  },
  {
    id: 3,
    name: 'Emma Williams',
    role: 'Verified Buyer',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    rating: 5,
    comment: 'I love the second-hand section! Found amazing vintage pieces at unbelievable prices. The seller ratings give me confidence every time I shop.',
  },
];
