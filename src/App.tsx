/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { CatalogView } from './components/CatalogView';
import { MarketplaceView } from './components/MarketplaceView';
import { CartView } from './components/CartView';
import { CheckoutView } from './components/CheckoutView';
import { OrderSuccessView } from './components/OrderSuccessView';
import { MyOrdersView } from './components/MyOrdersView';
import { AdminPanel } from './components/AdminPanel';
import { ProductDetailModal } from './components/ProductDetailModal';
import { Toast } from './components/Toast';

const MainAppContent: React.FC = () => {
  const { activeTab } = useStore();
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');

  const renderCurrentView = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView />;
      case 'catalog':
        return <CatalogView />;
      case 'marketplace':
        return <MarketplaceView />;
      case 'cart':
        if (checkoutStep === 'checkout') {
          return (
            <CheckoutView
              onBackToCart={() => setCheckoutStep('cart')}
              onOrderPlaced={() => setCheckoutStep('success')}
            />
          );
        }
        if (checkoutStep === 'success') {
          return <OrderSuccessView />;
        }
        return (
          <CartView
            onProceedToCheckout={() => setCheckoutStep('checkout')}
          />
        );
      case 'orders':
        return <MyOrdersView />;
      case 'admin':
        return <AdminPanel />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Toast popup */}
      <Toast />

      {/* Main Container Wrapper */}
      <div className="max-w-2xl mx-auto min-h-screen bg-[#0c1017] flex flex-col shadow-2xl shadow-cyan-950/30 border-x border-slate-800/80 relative">
        {/* Top Header */}
        <Header />

        {/* Dynamic Content View */}
        <main className="flex-1 pt-3">
          {renderCurrentView()}
        </main>

        {/* Bottom Navigation Dock */}
        <BottomNav />

        {/* Product Details Drawer/Modal */}
        <ProductDetailModal />
      </div>
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainAppContent />
    </StoreProvider>
  );
}
