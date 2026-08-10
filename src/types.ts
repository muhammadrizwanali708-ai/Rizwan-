export type CategoryId = 'all' | 'electronics' | 'fashion' | 'home' | 'beauty' | 'sports' | 'accessories';

export interface Category {
  id: CategoryId;
  name: string;
  iconName: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  stock: number;
  rating: number;
  reviewsCount: number;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export type OrderStatus = 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export type PaymentMethod = 'Cash on Delivery' | 'EasyPaisa' | 'JazzCash' | 'Credit / Debit Card';

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  postalCode?: string;
  deliveryNotes?: string;
  accountNumber?: string; // For EasyPaisa / JazzCash
}

export interface Order {
  id: string;
  customerDetails: CustomerDetails;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  createdAt: string;
}

export type ActiveTab = 'home' | 'catalog' | 'marketplace' | 'cart' | 'orders' | 'admin';

export interface ToastMessage {
  id: string;
  text: string;
  type?: 'success' | 'info' | 'error';
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string;
  isVerifiedPurchase?: boolean;
}

