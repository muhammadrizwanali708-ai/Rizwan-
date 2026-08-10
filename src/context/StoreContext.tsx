import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, CategoryId, ActiveTab, CustomerDetails, OrderStatus, ToastMessage, PaymentMethod, Review } from '../types';
import { INITIAL_PRODUCTS, INITIAL_ORDERS, INITIAL_REVIEWS } from '../data/initialProducts';

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  reviews: Review[];
  activeTab: ActiveTab;
  selectedCategory: CategoryId;
  searchQuery: string;
  selectedProduct: Product | null;
  lastPlacedOrder: Order | null;
  toast: ToastMessage | null;
  isAdminView: boolean;
  selectedCity: string;
  coins: number;
  
  // Actions
  setActiveTab: (tab: ActiveTab) => void;
  setSelectedCategory: (cat: CategoryId) => void;
  setSearchQuery: (query: string) => void;
  setSelectedProduct: (product: Product | null) => void;
  setLastPlacedOrder: (order: Order | null) => void;
  setSelectedCity: (city: string) => void;
  useCoins: (amount: number) => boolean;
  earnCoins: (amount: number) => void;
  
  addToCart: (product: Product, quantity?: number, selectedColor?: string, selectedSize?: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  
  placeOrder: (customerDetails: CustomerDetails, deliveryFee?: number, discount?: number, paymentMethod?: PaymentMethod) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  cancelOrder: (orderId: string) => void;
  
  addProduct: (productData: Omit<Product, 'id' | 'createdAt'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  addReview: (reviewData: { productId: string; userName: string; rating: number; comment: string; isVerifiedPurchase?: boolean }) => void;
  resetDemoData: () => void;
  showToast: (text: string, type?: 'success' | 'info' | 'error') => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const LOCAL_STORAGE_PRODUCTS = 'pkshop_mobile_products_v2';
const LOCAL_STORAGE_CART = 'pkshop_mobile_cart_v2';
const LOCAL_STORAGE_ORDERS = 'pkshop_mobile_orders_v2';
const LOCAL_STORAGE_REVIEWS = 'pkshop_mobile_reviews_v2';
const LOCAL_STORAGE_COINS = 'pkshop_mobile_coins_v2';
const LOCAL_STORAGE_CITY = 'pkshop_mobile_city_v2';


export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 1. Initialize Products
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_PRODUCTS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load products from localStorage', e);
    }
    return INITIAL_PRODUCTS;
  });

  // 2. Initialize Cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CART);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load cart from localStorage', e);
    }
    return [];
  });

  // 3. Initialize Orders
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_ORDERS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load orders from localStorage', e);
    }
    return INITIAL_ORDERS;
  });

  // 4. Initialize Reviews
  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_REVIEWS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load reviews from localStorage', e);
    }
    return INITIAL_REVIEWS;
  });

  // 5. Initialize Coins & City
  const [coins, setCoins] = useState<number>(() => {

    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_COINS);
      if (saved !== null) return parseInt(saved, 10);
    } catch (e) {
      console.error('Failed to load coins', e);
    }
    return 350; // Welcome 350 PK Coins
  });

  const [selectedCity, setSelectedCity] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CITY);
      if (saved) return saved;
    } catch (e) {
      console.error('Failed to load city', e);
    }
    return 'Lahore';
  });

  // UI States
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [lastPlacedOrder, setLastPlacedOrder] = useState<Order | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Persistence
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_PRODUCTS, JSON.stringify(products));
    } catch (e) {
      console.error('Failed to save products', e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_CART, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart', e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_ORDERS, JSON.stringify(orders));
    } catch (e) {
      console.error('Failed to save orders', e);
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_REVIEWS, JSON.stringify(reviews));
    } catch (e) {
      console.error('Failed to save reviews', e);
    }
  }, [reviews]);


  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_COINS, coins.toString());
    } catch (e) {
      console.error('Failed to save coins', e);
    }
  }, [coins]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_CITY, selectedCity);
    } catch (e) {
      console.error('Failed to save city', e);
    }
  }, [selectedCity]);

  const showToast = (text: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({
      id: Date.now().toString(),
      text,
      type
    });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const useCoins = (amount: number): boolean => {
    if (coins >= amount) {
      setCoins(prev => prev - amount);
      return true;
    }
    return false;
  };

  const earnCoins = (amount: number) => {
    setCoins(prev => prev + amount);
    showToast(`🎉 Earned +${amount} PK Coins!`, 'success');
  };

  const addToCart = (product: Product, quantity = 1, selectedColor?: string, selectedSize?: string) => {
    if (product.stock <= 0) {
      showToast('Sorry, this item is out of stock in PK Shop', 'error');
      return;
    }

    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        const newQty = updated[existingIndex].quantity + quantity;
        if (newQty > product.stock) {
          showToast(`Maximum available stock reached (${product.stock})`, 'info');
          updated[existingIndex].quantity = product.stock;
        } else {
          updated[existingIndex].quantity = newQty;
          showToast(`Updated "${product.name}" in PK Shop cart (${newQty})`);
        }
        return updated;
      } else {
        showToast(`Added "${product.name}" to PK Shop cart`);
        return [...prevCart, { product, quantity: Math.min(quantity, product.stock), selectedColor, selectedSize }];
      }
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.product.id === productId) {
          const maxQty = item.product.stock;
          const finalQty = Math.min(quantity, maxQty);
          if (quantity > maxQty) {
            showToast(`Limited to stock quantity (${maxQty})`, 'info');
          }
          return { ...item, quantity: finalQty };
        }
        return item;
      });
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prevCart => {
      const removed = prevCart.find(i => i.product.id === productId);
      if (removed) {
        showToast(`Removed "${removed.product.name}" from cart`, 'info');
      }
      return prevCart.filter(item => item.product.id !== productId);
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const placeOrder = (
    customerDetails: CustomerDetails,
    deliveryFee = 0,
    discount = 0,
    paymentMethod: PaymentMethod = 'Cash on Delivery'
  ): Order => {
    const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const totalAmount = Math.max(0, subtotal + deliveryFee - discount);

    const newOrder: Order = {
      id: `PK-${Math.floor(10000 + Math.random() * 90000)}`,
      customerDetails,
      items: cart.map(item => ({
        productId: item.product.id,
        productName: item.product.name,
        productImage: item.product.image,
        price: item.product.price,
        quantity: item.quantity,
        selectedColor: item.selectedColor,
        selectedSize: item.selectedSize
      })),
      subtotal,
      deliveryFee,
      discount,
      totalAmount,
      paymentMethod,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    // Deduct stock for ordered items
    setProducts(prevProducts => {
      return prevProducts.map(p => {
        const cartItem = cart.find(ci => ci.product.id === p.id);
        if (cartItem) {
          return {
            ...p,
            stock: Math.max(0, p.stock - cartItem.quantity)
          };
        }
        return p;
      });
    });

    setOrders(prevOrders => [newOrder, ...prevOrders]);
    clearCart();
    setLastPlacedOrder(newOrder);

    // Reward user with PK Coins for making a purchase
    const earnedCoinsCount = Math.round(totalAmount * 0.05); // 5% cashback in PK coins
    if (earnedCoinsCount > 0) {
      earnCoins(earnedCoinsCount);
    }

    showToast(`Order #${newOrder.id} placed successfully via ${paymentMethod}!`, 'success');
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prevOrders => {
      return prevOrders.map(o => {
        if (o.id === orderId) {
          return { ...o, status };
        }
        return o;
      });
    });
    showToast(`Order ${orderId} status updated to ${status}`);
  };

  const cancelOrder = (orderId: string) => {
    const targetOrder = orders.find(o => o.id === orderId);
    if (!targetOrder) return;

    if (targetOrder.status !== 'Pending') {
      showToast(`Cannot cancel order in ${targetOrder.status} state`, 'error');
      return;
    }

    // Restore stock
    setProducts(prevProducts => {
      return prevProducts.map(p => {
        const itemInOrder = targetOrder.items.find(i => i.productId === p.id);
        if (itemInOrder) {
          return { ...p, stock: p.stock + itemInOrder.quantity };
        }
        return p;
      });
    });

    updateOrderStatus(orderId, 'Cancelled');
    showToast(`Order ${orderId} has been cancelled`, 'info');
  };

  const addProduct = (productData: Omit<Product, 'id' | 'createdAt'>) => {
    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setProducts(prev => [newProduct, ...prev]);
    showToast(`Product "${newProduct.name}" added to PK Shop!`);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    showToast(`Product "${updatedProduct.name}" updated!`);
  };

  const deleteProduct = (productId: string) => {
    const target = products.find(p => p.id === productId);
    setProducts(prev => prev.filter(p => p.id !== productId));
    if (target) {
      showToast(`Deleted product "${target.name}"`, 'info');
    }
  };

  const addReview = ({
    productId,
    userName,
    rating,
    comment,
    isVerifiedPurchase = false
  }: {
    productId: string;
    userName: string;
    rating: number;
    comment: string;
    isVerifiedPurchase?: boolean;
  }) => {
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId,
      userName: userName.trim() || 'Anonymous Customer',
      rating,
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
      isVerifiedPurchase
    };

    setReviews(prevReviews => {
      const updatedReviews = [newReview, ...prevReviews];

      // Update product rating and reviews count
      setProducts(prevProducts => {
        return prevProducts.map(p => {
          if (p.id === productId) {
            const productReviews = updatedReviews.filter(r => r.productId === productId);
            const totalRating = productReviews.reduce((sum, r) => sum + r.rating, 0);
            const avgRating = Math.round((totalRating / productReviews.length) * 10) / 10;
            const updatedProd = {
              ...p,
              rating: avgRating,
              reviewsCount: productReviews.length
            };

            // Sync selectedProduct if open
            if (selectedProduct && selectedProduct.id === productId) {
              setSelectedProduct(updatedProd);
            }

            return updatedProd;
          }
          return p;
        });
      });

      return updatedReviews;
    });

    showToast('Thank you! Your product review has been published.', 'success');
  };

  const resetDemoData = () => {
    setProducts(INITIAL_PRODUCTS);
    setOrders(INITIAL_ORDERS);
    setReviews(INITIAL_REVIEWS);
    setCart([]);
    setCoins(350);
    localStorage.removeItem(LOCAL_STORAGE_PRODUCTS);
    localStorage.removeItem(LOCAL_STORAGE_CART);
    localStorage.removeItem(LOCAL_STORAGE_ORDERS);
    localStorage.removeItem(LOCAL_STORAGE_REVIEWS);
    localStorage.removeItem(LOCAL_STORAGE_COINS);
    showToast('Reset Zenvora to default products & orders', 'info');
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        orders,
        reviews,
        activeTab,
        selectedCategory,
        searchQuery,
        selectedProduct,
        lastPlacedOrder,
        toast,
        isAdminView: activeTab === 'admin',
        selectedCity,
        coins,
        
        setActiveTab,
        setSelectedCategory,
        setSearchQuery,
        setSelectedProduct,
        setLastPlacedOrder,
        setSelectedCity,
        useCoins,
        earnCoins,
        
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        
        placeOrder,
        updateOrderStatus,
        cancelOrder,
        
        addProduct,
        updateProduct,
        deleteProduct,
        addReview,
        resetDemoData,
        showToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );

};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
