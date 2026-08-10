import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Wireless Active Noise-Canceling Headphones',
    category: 'electronics',
    price: 4999,
    originalPrice: 7999,
    description: 'Immersive sound quality with active noise cancellation, 30-hour battery life, and ergonomic memory foam ear cushions.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
    stock: 24,
    rating: 4.8,
    reviewsCount: 142,
    isFeatured: true,
    isNewArrival: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-2',
    name: 'Smart AMOLED Fitness Watch Pro',
    category: 'electronics',
    price: 3499,
    originalPrice: 4999,
    description: 'Track your steps, heart rate, sleep patterns, and daily workout metrics with an ultra-bright AMOLED display and 7-day battery life.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
    stock: 18,
    rating: 4.6,
    reviewsCount: 89,
    isFeatured: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-3',
    name: 'Classic Urban Denim Jacket',
    category: 'fashion',
    price: 2899,
    originalPrice: 3800,
    description: 'Timeless premium denim crafted with durable cotton twill, featuring a relaxed modern fit and stylish antique bronze buttons.',
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&q=80&w=800',
    stock: 12,
    rating: 4.7,
    reviewsCount: 64,
    isFeatured: false,
    isNewArrival: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-4',
    name: 'Ergonomic Leather Executive Chair',
    category: 'home',
    price: 12500,
    originalPrice: 15999,
    description: 'Premium PU leather office chair with adjustable lumbar support, 360-degree swivel, and smooth rolling casters.',
    image: 'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?auto=format&fit=crop&q=80&w=800',
    stock: 8,
    rating: 4.9,
    reviewsCount: 210,
    isFeatured: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-5',
    name: 'Hydrating Glow Facial Serum (30ml)',
    category: 'beauty',
    price: 1499,
    originalPrice: 1999,
    description: 'Nourishing facial serum infused with Hyaluronic Acid, Vitamin C, and organic botanical extracts for glowing, healthy skin.',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
    stock: 35,
    rating: 4.9,
    reviewsCount: 178,
    isFeatured: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-6',
    name: 'Non-Slip Eco Gym & Yoga Mat',
    category: 'sports',
    price: 1899,
    originalPrice: 2500,
    description: '6mm extra-thick eco-friendly TPE yoga mat with dual non-slip texture and alignment lines for optimal cushioning and balance.',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&q=80&w=800',
    stock: 15,
    rating: 4.5,
    reviewsCount: 52,
    isFeatured: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-7',
    name: 'Polarized Aviator UV Sunglasses',
    category: 'accessories',
    price: 1299,
    originalPrice: 1999,
    description: '100% UV400 protection lightweight alloy frame with anti-glare TAC polarized lenses for ultimate clarity and style.',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800',
    stock: 30,
    rating: 4.7,
    reviewsCount: 115,
    isFeatured: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-8',
    name: 'Waterproof Portable Bluetooth Speaker',
    category: 'electronics',
    price: 2499,
    originalPrice: 3500,
    description: 'IPX7 waterproof wireless speaker delivering 360-degree punchy bass and up to 16 hours of continuous playback.',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=800',
    stock: 5,
    rating: 4.8,
    reviewsCount: 96,
    isFeatured: false,
    createdAt: new Date().toISOString()
  }
];

export const INITIAL_ORDERS = [
  {
    id: 'ORD-92801',
    customerDetails: {
      fullName: 'Muhammad Rizwan Ali',
      phone: '0300-1234567',
      address: 'House #45, Block C, Gulberg III',
      city: 'Lahore',
      postalCode: '54000',
      deliveryNotes: 'Call on arrival at main gate'
    },
    items: [
      {
        productId: 'prod-1',
        productName: 'Wireless Active Noise-Canceling Headphones',
        productImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
        price: 4999,
        quantity: 1
      }
    ],
    subtotal: 4999,
    deliveryFee: 0,
    discount: 0,
    totalAmount: 4999,
    paymentMethod: 'Cash on Delivery' as const,
    status: 'Processing' as const,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString() // 1 day ago
  },
  {
    id: 'ORD-92802',
    customerDetails: {
      fullName: 'Ayesha Khan',
      phone: '0321-9876543',
      address: 'Flat 302, Paragon Towers, Clifton Block 2',
      city: 'Karachi',
      postalCode: '75600',
      deliveryNotes: 'Leave near reception if not home'
    },
    items: [
      {
        productId: 'prod-5',
        productName: 'Hydrating Glow Facial Serum (30ml)',
        productImage: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
        price: 1499,
        quantity: 2
      }
    ],
    subtotal: 2998,
    deliveryFee: 0,
    discount: 200,
    totalAmount: 2798,
    paymentMethod: 'EasyPaisa' as const,
    status: 'Pending' as const,
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString() // 2 hours ago
  }
];

export const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    userName: 'Muhammad Ali',
    rating: 5,
    comment: 'The active noise cancellation is remarkable! Excellent sound quality and battery life. Delivered in 2 days.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
    isVerifiedPurchase: true
  },
  {
    id: 'rev-2',
    productId: 'prod-1',
    userName: 'Zainab Fatima',
    rating: 5,
    comment: 'Super comfortable cushions and crystal-clear audio during long online meetings. Highly recommended!',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    isVerifiedPurchase: true
  },
  {
    id: 'rev-3',
    productId: 'prod-1',
    userName: 'Usman Tariq',
    rating: 4,
    comment: 'Very solid build and sleek dark finish. COD process was super smooth.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
    isVerifiedPurchase: true
  },
  {
    id: 'rev-4',
    productId: 'prod-2',
    userName: 'Ayesha Khan',
    rating: 5,
    comment: 'AMOLED screen is vibrant even outdoors in daylight. Heart rate and step accuracy is spot on.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    isVerifiedPurchase: true
  },
  {
    id: 'rev-5',
    productId: 'prod-5',
    userName: 'Sania Mirza',
    rating: 5,
    comment: 'Leaves skin feeling soft and glowing! Genuine product and fast courier delivery.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4).toISOString(),
    isVerifiedPurchase: true
  }
];

