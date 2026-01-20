
import React from 'react';
import { CartItem } from '../types';
import { X, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';

interface CartProps {
  items: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onRemove: (index: number) => void;
  onCheckout: () => void;
}

export const Cart: React.FC<CartProps> = ({ items, isOpen, onClose, onRemove, onCheckout }) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-left">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-amber-900 text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} />
            <h2 className="text-lg font-bold">سلة المشتريات</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
              <ShoppingBag size={64} strokeWidth={1} />
              <p className="text-lg">السلة فارغة حالياً</p>
              <button 
                onClick={onClose}
                className="text-amber-900 font-bold border-b border-amber-900"
              >
                ابدأ التسوق الآن
              </button>
            </div>
          ) : (
            items.map((item, index) => (
              <div key={index} className="flex gap-4 p-3 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">{item.name}</h4>
                  <p className="text-sm text-gray-500">الوزن: {item.weightGrams >= 1000 ? `${item.weightGrams/1000} كجم` : `${item.weightGrams} جم`}</p>
                  <p className="text-sm text-gray-500">الكمية: {item.quantity}</p>
                  <p className="text-amber-900 font-bold mt-1">{item.price * item.quantity} ج.م</p>
                </div>
                <button 
                  onClick={() => onRemove(index)}
                  className="text-red-400 hover:text-red-600 transition self-center p-2"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-4 border-t border-gray-100 bg-gray-50">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-600">إجمالي السلة:</span>
              <span className="text-2xl font-black text-amber-900">{subtotal} ج.م</span>
            </div>
            <button 
              onClick={onCheckout}
              className="w-full bg-amber-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-amber-800 transition shadow-lg shadow-amber-900/20"
            >
              <span>إتمام الطلب</span>
              <ArrowLeft size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
