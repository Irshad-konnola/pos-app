
import React, { useState } from 'react';
import { LogOut, User as UserIcon, ShoppingCart } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import { APP_CONFIG, POS_SETTINGS } from '../utils/constants';
import CartSidebar from '../features/cart/CartSidebar';

interface POSLayoutProps {
  children: React.ReactNode;
}

const POSLayout: React.FC<POSLayoutProps> = ({ children }) => {
  const { user, logout } = useAuthStore();
  const [isMobileCartOpen, setIsMobileCartOpen] = useState(false);
  
  const items = useCartStore((state) => state.items);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = getTotalPrice() * (1 + POS_SETTINGS.TAX_RATE);

  return (
    <div className="flex h-screen w-full bg-linear-to-br from-slate-50 via-white to-slate-50/30 overflow-hidden font-sans antialiased">
      
      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Premium Header */}
        <header className="h-16 md:h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 flex items-center justify-between px-4 md:px-8 shrink-0 z-20 shadow-sm">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 md:gap-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl flex items-center justify-center shadow-lg relative overflow-hidden group">
              {/* Shine effect */}
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="text-white font-black text-lg md:text-xl relative z-10 tracking-tighter">L</span>
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-black text-slate-900 tracking-tight leading-none">
                {APP_CONFIG.NAME}
              </h1>
              <p className="text-[10px] md:text-xs text-slate-500 font-medium tracking-wide hidden sm:block">
                Point of Sale System
              </p>
            </div>
          </div>
          
          {/* User Info & Actions */}
          <div className="flex items-center gap-3 md:gap-6">
            
            {/* User Profile */}
            <div className="flex items-center gap-3 bg-slate-50/80 backdrop-blur-sm px-3 md:px-4 py-2 md:py-2.5 rounded-xl border border-slate-200/60 shadow-sm">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-sm font-bold text-slate-900 leading-none">
                  {user?.name || 'Staff Member'}
                </span>
                <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mt-0.5">
                  {user?.role || 'Cashier'}
                </span>
              </div>
              
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-linear-to-br from-slate-200 to-slate-100 flex items-center justify-center border-2 border-white shadow-sm">
                <UserIcon size={18} className="text-slate-600" strokeWidth={2.5} />
              </div>
            </div>
            
            {/* Logout Button */}
            <button 
              onClick={logout} 
              className="p-2.5 md:p-3 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 active:scale-90"
              title="Logout"
            >
              <LogOut size={20} strokeWidth={2} />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-hidden flex relative">
          {children}
        </main>

        {totalItems > 0 && !isMobileCartOpen && (
          <div className="lg:hidden fixed bottom-6 left-4 right-4 z-30 px-2">
            <button 
              onClick={() => setIsMobileCartOpen(true)}
              className="w-full bg-linear-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-4 md:p-5 rounded-2xl shadow-[0_12px_40px_-8px_rgba(0,0,0,0.4)] flex items-center justify-between active:scale-[0.97] transition-all duration-300 border-2 border-slate-700 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-active:translate-x-full transition-transform duration-500" />
              
              <div className="flex items-center gap-4 relative z-10">
                <div className="bg-white text-slate-900 w-10 h-10 rounded-xl flex items-center justify-center text-base font-black shadow-lg">
                  {totalItems}
                </div>
                <div className="flex flex-col items-start">
                  <span className="font-bold text-base leading-none mb-1">View Order</span>
                  <span className="text-xs text-slate-300 font-medium">{items.length} {items.length === 1 ? 'item' : 'items'}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3 relative z-10">
                <span className="font-black text-xl md:text-2xl tracking-tighter tabular-nums">
                  ${totalAmount.toFixed(2)}
                </span>
                <ShoppingCart size={24} strokeWidth={2.5} />
              </div>
            </button>
          </div>
        )}
      </div>

      {/* Desktop: Right Sidebar Cart */}
      <div className="hidden lg:block h-full z-40 relative">
        <CartSidebar />
      </div>

      {/* Mobile: Full-Screen Cart Modal */}
      {isMobileCartOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Premium Backdrop with Blur */}
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-md transition-all duration-300"
            onClick={() => setIsMobileCartOpen(false)}
            style={{ animation: 'fadeIn 0.3s ease-out' }}
          />
          
          {/* Sliding Cart Panel */}
          <div 
            className="absolute top-0 right-0 bottom-0 w-full sm:w-105 bg-white shadow-2xl"
            style={{ animation: 'slideInFromRight 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            <CartSidebar onClose={() => setIsMobileCartOpen(false)} />
          </div>
        </div>
      )}

      {/* Global Animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideInFromRight {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }

        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: rgba(148, 163, 184, 0.3) transparent;
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: rgba(148, 163, 184, 0.3);
          border-radius: 20px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: rgba(148, 163, 184, 0.5);
        }

        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default POSLayout;