
import React, { useState } from 'react';
import { Product, CartItem } from '../types';
import { WEIGHT_OPTIONS } from '../constants';
import { Plus, Minus, ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (item: CartItem) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [selectedWeight, setSelectedWeight] = useState(250);
  const [quantity, setQuantity] = useState(1);

  const price = (product.pricePerKg / 1000) * selectedWeight;

  const handleAdd = () => {
    onAddToCart({
      productId: product.id,
      name: product.name,
      weightGrams: selectedWeight,
      price: price,
      quantity: quantity
    });
    // Reset local quantity
    setQuantity(1);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-amber-50 overflow-hidden hover:shadow-md transition group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <div className="absolute top-2 right-2 bg-amber-900 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
          {product.category}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-4 h-10 line-clamp-2">{product.description}</p>
        
        <div className="mb-4">
          <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">اختر الوزن</label>
          <div className="grid grid-cols-3 gap-2">
            {WEIGHT_OPTIONS.map(weight => (
              <button
                key={weight}
                onClick={() => setSelectedWeight(weight)}
                className={`py-1.5 px-1 rounded-lg text-xs font-bold border transition ${
                  selectedWeight === weight 
                    ? 'bg-amber-900 border-amber-900 text-white shadow-sm' 
                    : 'bg-white border-gray-200 text-gray-600 hover:border-amber-300'
                }`}
              >
                {weight >= 1000 ? `${weight/1000} كجم` : `${weight} جم`}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-50">
          <div>
            <span className="block text-xs text-gray-400">السعر</span>
            <span className="text-xl font-black text-amber-900">{price * quantity} <small className="text-xs font-normal">ج.م</small></span>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-gray-100 rounded-xl px-2">
              <button 
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="p-1 hover:text-amber-700 transition"
              >
                <Minus size={16} />
              </button>
              <span className="w-8 text-center font-bold text-gray-700">{quantity}</span>
              <button 
                onClick={() => setQuantity(q => q + 1)}
                className="p-1 hover:text-amber-700 transition"
              >
                <Plus size={16} />
              </button>
            </div>
            
            <button 
              onClick={handleAdd}
              className="bg-amber-900 text-white p-3 rounded-xl hover:bg-amber-800 transition shadow-lg shadow-amber-900/20 active:scale-95"
            >
              <ShoppingBag size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
