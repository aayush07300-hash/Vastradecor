export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  salePrice?: number;
  inventory: number;
  images: string[];
  category: string;
  categorySlug: string;
  tags: string[];
  sizes?: string[];
  colors?: ProductColor[];
  isFeatured: boolean;
  isBestSeller: boolean;
  isOnSale: boolean;
  isClearance: boolean;
  isNew: boolean;
  rating: number;
  reviewCount: number;
  createdAt: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Category {
  id: string;
  title: string;
  slug: string;
  image: string;
  description?: string;
  productCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
  color?: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  title: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
  avatar?: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalPrice: number;
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  paymentStatus: "PENDING" | "PAID" | "FAILED" | "REFUNDED";
  shippingStatus: "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  shippingAddress: Address;
  couponCode?: string;
  stripePaymentId?: string;
  createdAt: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  productTitle: string;
  productImage: string;
  quantity: number;
  price: number;
  size?: string;
  color?: string;
}

export interface Address {
  firstName: string;
  lastName: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: "PERCENT" | "FIXED";
  discountValue: number;
  minPurchase: number;
  maxUses: number;
  usedCount: number;
  expiresAt: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  link: string;
  buttonText: string;
  isActive: boolean;
  position: number;
}

export interface Testimonial {
  id: string;
  name: string;
  title: string;
  comment: string;
  rating: number;
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: NavigationItem[];
}
