export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  subcategory: string;
  brand: string;
  rating: number;
  reviewCount: number;
  images: string[];
  features?: string[];
  inStock: boolean;
  stockQuantity: number;
  specifications: Record<string, string | undefined>; // Allow undefined
  tags: string[];
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
  slug?: string;
}
  
  export interface CartItem {
    id: string;
    product: Product;
    quantity: number;
    selectedVariant?: ProductVariant;
  }
  
  export interface ProductVariant {
    id: string;
    name: string;
    value: string;
    priceModifier: number;
  }
  
  export interface CartStore {
    items: CartItem[];
    total: number;
    itemCount: number;
    addItem: (product: Product, quantity?: number, variant?: ProductVariant) => void;
    removeItem: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    getItemQuantity: (productId: string) => number;
  }
  
  export interface User {
    id: string;
    email: string;
    name: string;
    avatar?: string;
    role: 'admin' | 'user';
  }
  
  export interface AuthStore {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
    register: (userData: RegisterData) => Promise<boolean>;
  }
  
  export interface RegisterData {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
  }
  
  export interface LoginData {
    email: string;
    password: string;
  }
  
  export interface ProductFilters {
    category?: string;
    priceRange?: [number, number];
    rating?: number;
    inStock?: boolean;
    brands?: string[];
    sortBy?: 'name' | 'price' | 'rating' | 'newest';
    sortOrder?: 'asc' | 'desc';
    search?: string;
  }
  
  export interface PaymentData {
    cardNumber: string;
    expiryDate: string;
    cvv: string;
    cardholderName: string;
    billingAddress: {
      street: string;
      city: string;
      state: string;
      zipCode: string;
      country: string;
    };
  }
  
  export interface Order {
    id: string;
    items: CartItem[];
    total: number;
    status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    paymentMethod: string;
    shippingAddress: Address;
    billingAddress: Address;
    createdAt: string;
    updatedAt: string;
  }
  
  export interface Address {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  }
  
  export interface Category {
    id: string;
    name: string;
    slug: string;
    description?: string;
    image?: string;
    subcategories?: Category[];
  }
  
  export interface Brand {
    id: string;
    name: string;
    logo?: string;
    description?: string;
  }
  