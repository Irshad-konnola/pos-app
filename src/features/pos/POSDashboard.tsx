import React, { useState } from 'react';
import { categories, menuItems } from '../../data/dummy';
import type { MenuItem } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { Beef, Coffee, IceCream, Pizza, Utensils, Plus, Search, X } from 'lucide-react';

const IconMap: Record<string, React.ElementType> = {
  Utensils, Beef, Pizza, Coffee, IceCream,
};

const POSDashboard: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const addToCart = useCartStore((state) => state.addToCart);

  const filteredItems = menuItems
    .filter(item => activeCategory === 'all' || item.categoryId === activeCategory)
    .filter(item => 
      searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

  return (
    <div className="flex h-full w-full bg-linear-to-br from-slate-50 via-white to-slate-50/30">
      
      {/* Premium Left Sidebar with Glass Effect */}
      <div className="w-20 md:w-28 bg-white/60 backdrop-blur-xl border-r border-slate-200/60 flex flex-col items-center py-6 md:py-8 gap-2 md:gap-3 shrink-0 z-10 overflow-y-auto hide-scrollbar shadow-[4px_0_24px_-8px_rgba(0,0,0,0.06)]">
        {categories.map((category) => {
          const IconComponent = IconMap[category.icon] || Utensils;
          const isActive = activeCategory === category.id;
          
          return (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`relative flex flex-col items-center justify-center w-16 h-20 md:w-20 md:h-24 rounded-2xl transition-all duration-300 group overflow-hidden ${
                isActive 
                  ? 'bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white shadow-[0_8px_16px_-4px_rgba(0,0,0,0.3)] scale-105' 
                  : 'bg-white/40 text-slate-600 hover:bg-white hover:text-slate-900 hover:shadow-md backdrop-blur-sm'
              }`}
            >
              {/* Subtle gradient overlay on hover */}
              <div className={`absolute inset-0 bg-linear-to-br from-slate-100/0 to-slate-200/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${isActive ? 'hidden' : ''}`} />
              
              <IconComponent 
                size={isActive ? 26 : 24} 
                className={`mb-2 transition-all duration-300 relative z-10 ${
                  isActive ? 'scale-110 drop-shadow-sm' : 'group-hover:scale-110'
                }`} 
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={`text-[9px] md:text-[10px] font-bold tracking-widest uppercase relative z-10 transition-all duration-300 ${
                isActive ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'
              }`}>
                {category.name}
              </span>
              
              {/* Active indicator */}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full shadow-lg" />
              )}
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto pb-32 lg:pb-8 custom-scrollbar relative">
        
        {/* Floating Search Button */}
        <div className="absolute top-4 right-4 md:top-6 md:right-6 z-30">
          {!isSearchOpen ? (
            <button
              onClick={() => setIsSearchOpen(true)}
              className="w-10 h-10 md:w-12 md:h-12 bg-white/90 backdrop-blur-md rounded-full shadow-lg hover:shadow-xl border border-slate-200/60 flex items-center justify-center text-slate-600 hover:text-slate-900 transition-all duration-200 group"
            >
              <Search size={18} className="md:w-5 md:h-5 group-hover:scale-110 transition-transform" />
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search 
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" 
                  size={16} 
                />
                <input
                  type="text"
                  placeholder="Search items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-48 md:w-64 pl-9 pr-3 py-2 bg-white/95 backdrop-blur-md border border-slate-200 rounded-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-400 shadow-lg"
                  autoFocus
                />
              </div>
              <button
                onClick={() => {
                  setIsSearchOpen(false);
                  setSearchQuery('');
                }}
                className="w-8 h-8 bg-white/90 backdrop-blur-md rounded-full shadow-md hover:shadow-lg border border-slate-200/60 flex items-center justify-center text-slate-500 hover:text-slate-700 transition-all"
              >
                <X size={14} />
              </button>
            </div>
          )}
        </div>

        <div className="p-4 md:p-6 lg:p-8 pt-16 md:pt-20">
          {/* Category Title */}
          <div className="mb-4 md:mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
              {categories.find(cat => cat.id === activeCategory)?.name || 'All Items'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'} available
            </p>
            {searchQuery && (
              <p className="text-xs text-slate-500 mt-1">
                Searching for: "{searchQuery}"
              </p>
            )}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 md:gap-6">
            {filteredItems.map((item: MenuItem, index: number) => (
              <div 
                key={item.id} 
                className="group bg-white rounded-3xl border-2 border-slate-100 overflow-hidden flex flex-col shadow-sm hover:shadow-2xl hover:border-slate-200 hover:-translate-y-1 transition-all duration-300 h-full"
                style={{ 
                  animationDelay: `${index * 40}ms`,
                  animation: 'fadeInUp 0.5s ease-out forwards',
                  opacity: 0
                }}
              >
                <div className="w-full aspect-4/3 bg-linear-to-br from-slate-100 to-slate-50 relative overflow-hidden shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-105"
                  />
                  
                  <div className="absolute inset-0 bg-linear-to-t from-slate-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-xl shadow-lg border border-slate-200/50 group-hover:scale-105 transition-transform duration-300">
                    <span className="font-bold text-lg text-slate-900 tracking-tight">${item.price.toFixed(2)}</span>
                  </div>
                </div>

                <div className="p-5 md:p-6 flex flex-col flex-1">
                  <h3 className="text-lg md:text-xl font-bold text-slate-900 leading-tight tracking-tight mb-2">
                    {item.name}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 mb-4">
                    {item.description}
                  </p>
                  
                  <button 
                    onClick={() => addToCart(item)}
                    className="mt-auto w-full group/btn"
                  >
                    <div className="w-full py-3.5 md:py-4 bg-linear-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-xl md:rounded-2xl text-sm md:text-base font-bold flex items-center justify-center gap-2.5 shadow-md hover:shadow-xl active:scale-95 transition-all duration-300 relative overflow-hidden">
                      {/* Shine effect */}
                      <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
                      
                      <Plus size={18} strokeWidth={3} className="relative z-10" />
                      <span className="relative z-10">Add to Order</span>
                    </div>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400">
              <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                <Search size={32} strokeWidth={1.5} />
              </div>
              <p className="text-lg font-semibold mb-1">No items found</p>
              <p className="text-sm">Try adjusting your search or filter</p>
            </div>
          )}
        </div>
      </div>
      
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default POSDashboard;