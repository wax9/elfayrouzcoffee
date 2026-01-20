
import React from 'react';
import { ShoppingCart, Phone } from 'lucide-react';
import { STORE_PHONE } from '../constants';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onLogoClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ cartCount, onCartClick, onLogoClick }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-amber-100">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={onLogoClick}
        >
          <div className="w-10 h-10 bg-amber-900 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xl">ف</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-amber-900 leading-none">بن الفيروز</h1>
            <p className="text-[10px] text-amber-700 font-medium">أصالة القهوة في بني سويف</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a 
            href={`tel:${STORE_PHONE}`} 
            className="hidden md:flex items-center gap-1 text-amber-800 hover:text-amber-950 transition"
          >
            <Phone size={18} />
            <span className="text-sm font-semibold">{STORE_PHONE}</span>
          </a>
          
          <button 
            onClick={onCartClick}
            className="relative p-2 bg-amber-50 rounded-full text-amber-900 hover:bg-amber-100 transition"
          >
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
