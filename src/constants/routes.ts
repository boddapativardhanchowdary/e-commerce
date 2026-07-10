// ============================================================
// ROUTE CONSTANTS
// ============================================================

export const ROUTES = {
  // Landing
  LANDING: '/',

  // Auth
  LOGIN: '/auth/login',
  SIGNUP: '/auth/signup',
  FORGOT_PASSWORD: '/auth/forgot-password',

  // Buyer
  BUYER_HOME: '/buyer/home',
  BUYER_PRODUCTS: '/buyer/products',
  BUYER_PRODUCT_DETAIL: '/buyer/products/:id',
  BUYER_CATEGORIES: '/buyer/categories',
  BUYER_CART: '/buyer/cart',
  BUYER_WISHLIST: '/buyer/wishlist',
  BUYER_CHECKOUT: '/buyer/checkout',
  BUYER_ORDERS: '/buyer/orders',
  BUYER_PROFILE: '/buyer/profile',
  BUYER_SETTINGS: '/buyer/settings',

  // Seller
  SELLER_DASHBOARD: '/seller/dashboard',
  SELLER_ADD_PRODUCT: '/seller/products/add',
  SELLER_MY_PRODUCTS: '/seller/products',
  SELLER_EDIT_PRODUCT: '/seller/products/edit/:id',
  SELLER_ORDERS: '/seller/orders',
  SELLER_ANALYTICS: '/seller/analytics',
  SELLER_MESSAGES: '/seller/messages',
  SELLER_PROFILE: '/seller/profile',
  SELLER_SETTINGS: '/seller/settings',
} as const;

export const NAV_CATEGORIES = [
  { label: 'Electronics', href: '/buyer/categories?cat=electronics' },
  { label: 'Fashion', href: '/buyer/categories?cat=fashion' },
  { label: 'Home & Garden', href: '/buyer/categories?cat=home' },
  { label: 'Sports', href: '/buyer/categories?cat=sports' },
  { label: 'Books', href: '/buyer/categories?cat=books' },
  { label: 'Toys', href: '/buyer/categories?cat=toys' },
];
