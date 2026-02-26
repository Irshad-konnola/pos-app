import React from 'react';
import { Trash2, Plus, Minus, ShoppingBag, X, CreditCard } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { POS_SETTINGS } from '../../utils/constants';

interface CartSidebarProps {
  onClose?: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ onClose }) => {
  const { items, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCartStore();
  
  const subtotal = getTotalPrice();
  const tax = subtotal * POS_SETTINGS.TAX_RATE;
  const total = subtotal + tax;

  return (
    <aside className="w-full lg:w-96 bg-linear-to-br from-white to-slate-50/50 border-l border-slate-200/80 flex flex-col h-full shadow-2xl lg:shadow-[0_0_50px_-12px_rgba(0,0,0,0.15)] z-50 relative">
      
      {/* Compact Header */}
      <div className="p-4 border-b border-slate-200/60 bg-white/80 backdrop-blur-xl">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Current Order
            </h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-xs text-slate-500 font-medium">
                #{items.length} {items.length === 1 ? 'item' : 'items'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-1">
            {items.length > 0 && (
              <button 
                onClick={clearCart} 
                className="text-xs font-semibold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all"
              >
                Clear
              </button>
            )}
            
            {onClose && (
              <button 
                onClick={onClose} 
                className="lg:hidden p-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700"
              >
                <X size={16} strokeWidth={2.5} />
              </button>
            )}
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-linear-to-b from-transparent to-slate-50/30 custom-scrollbar">
        {items.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 px-4">
            <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-slate-100 to-slate-50 flex items-center justify-center mb-3">
              <ShoppingBag size={24} className="opacity-40" strokeWidth={1.5} />
            </div>
            <p className="font-semibold text-sm text-slate-600 mb-1">Cart is empty</p>
            <p className="text-xs text-center text-slate-400">
              Add items from menu
            </p>
          </div>
        ) : (
          items.map((item, index) => (
            <div 
              key={item.cartId} 
              className="bg-white/90 p-3 rounded-xl border border-slate-100 shadow-sm hover:shadow hover:border-slate-200 transition-all"
              style={{ 
                animationDelay: `${index * 30}ms`,
                animation: 'fadeIn 0.3s ease-out forwards'
              }}
            >
              <div className="flex justify-between items-start gap-2 mb-2">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm text-slate-900 leading-tight truncate">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    @{POS_SETTINGS.CURRENCY_SYMBOL}{item.price.toFixed(2)}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-bold text-sm text-slate-900">
                    {POS_SETTINGS.CURRENCY_SYMBOL}{(item.price * item.quantity).toFixed(2)}
                  </span>
                  <button 
                    onClick={() => removeFromCart(item.cartId)} 
                    className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                  >
                    <Trash2 size={14} strokeWidth={2} />
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-end gap-1">
                <button 
                  onClick={() => updateQuantity(item.cartId, item.quantity - 1)} 
                  className="w-7 h-7 flex items-center justify-center rounded-md bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-all"
                >
                  <Minus size={12} strokeWidth={3} />
                </button>
                
                <span className="font-semibold text-sm text-slate-900 w-7 text-center">
                  {item.quantity}
                </span>
                
                <button 
                  onClick={() => updateQuantity(item.cartId, item.quantity + 1)} 
                  className="w-7 h-7 flex items-center justify-center rounded-md bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-all"
                >
                  <Plus size={12} strokeWidth={3} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="p-4 bg-white/95 backdrop-blur-xl border-t border-slate-200/80 shadow-[0_-4px_12px_-8px_rgba(0,0,0,0.08)]">
        
        <div className="space-y-2 mb-3 text-sm">
          <div className="flex justify-between items-center text-slate-600">
            <span>Subtotal</span>
            <span className="font-semibold text-slate-900">
              {POS_SETTINGS.CURRENCY_SYMBOL}{subtotal.toFixed(2)}
            </span>
          </div>
          
          <div className="flex justify-between items-center text-slate-600">
            <span>Tax ({(POS_SETTINGS.TAX_RATE * 100).toFixed(0)}%)</span>
            <span className="font-semibold text-slate-900">
              {POS_SETTINGS.CURRENCY_SYMBOL}{tax.toFixed(2)}
            </span>
          </div>
          
          {/* Total */}
          <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
            <span className="font-bold text-slate-900">Total</span>
            <span className="text-xl font-black text-slate-900">
              {POS_SETTINGS.CURRENCY_SYMBOL}{total.toFixed(2)}
            </span>
          </div>
        </div>
        
        <button 
          disabled={items.length === 0}
          className="w-full py-3 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2
            disabled:bg-slate-100 disabled:text-slate-400 disabled:border disabled:border-slate-200 disabled:cursor-not-allowed
            bg-linear-to-r from-slate-900 to-slate-800 text-white hover:shadow-lg active:scale-[0.98]"
        >
          <CreditCard size={16} strokeWidth={2.5} />
          <span>Charge {POS_SETTINGS.CURRENCY_SYMBOL}{total.toFixed(2)}</span>
        </button>
        
        
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </aside>
  );
};

export default CartSidebar;