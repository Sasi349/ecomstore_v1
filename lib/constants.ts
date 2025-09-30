export const ROUTES = {
    HOME: '/',
    DASHBOARD: '/dashboard',
    LOGIN: '/login',
    PRODUCTS: '/products',
    CART: '/cart',
    CHECKOUT: '/checkout',
    CONFIRMATION: '/checkout/confirmation',
    ABOUT: '/about',
  } as const
  
  export const API_ENDPOINTS = {
    PRODUCTS: '/api/products',
    CART: '/api/cart',
    AUTH: '/api/auth',
    ORDERS: '/api/orders',
  } as const
  
  export const PRODUCT_CATEGORIES = [
    'Electronics',
    'Clothing',
    'Home & Garden',
    'Sports & Outdoors',
    'Books',
    'Beauty & Health',
    'Toys & Games',
    'Food & Beverages',
  ] as const
  
  export const BRANDS = [
    'Apple', 'Samsung', 'Nike', 'Adidas', 'Sony', 'Microsoft',
    'Google', 'Amazon', 'Dell', 'HP', 'Canon', 'Nikon'
  ] as const
  
  export const SORT_OPTIONS = [
    { value: 'name-asc', label: 'Name: A to Z' },
    { value: 'name-desc', label: 'Name: Z to A' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating-desc', label: 'Rating: High to Low' },
    { value: 'newest', label: 'Newest First' },
  ] as const
  
  export const ITEMS_PER_PAGE_OPTIONS = [12, 24, 48] as const
  
  export const CURRENCY = 'USD' as const
  export const DEFAULT_LOCALE = 'en-US' as const
  
  export const THEME_STORAGE_KEY = 'ecommerce-theme' as const
  export const CART_STORAGE_KEY = 'ecommerce-cart' as const
  
  export const BREAKPOINTS = {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536,
  } as const