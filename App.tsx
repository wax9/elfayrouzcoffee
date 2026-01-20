
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { Cart } from './components/Cart';
import { CheckoutForm } from './components/CheckoutForm';
import { PRODUCTS, STORE_PHONE, STORE_LOCATION } from './constants';
import { CartItem, OrderDetails } from './types';
import { generateOrderSummaryMessage } from './services/geminiService';
import { Coffee, MapPin, Instagram, Facebook, Smartphone } from 'lucide-react';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [view, setView] = useState<'shop' | 'checkout' | 'success'>('shop');
  const [lastOrder, setLastOrder] = useState<OrderDetails | null>(null);

  const addToCart = (item: CartItem) => {
    setCart(prev => {
      const existing = prev.findIndex(i => i.productId === item.productId && i.weightGrams === item.weightGrams);
      if (existing > -1) {
        const updated = [...prev];
        updated[existing].quantity += item.quantity;
        return updated;
      }
      return [...prev, item];
    });
    // Optional: show a small toast
  };

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const handleCheckout = async (details: OrderDetails) => {
    setLastOrder(details);
    
    // Generate AI message
    const waMessage = await generateOrderSummaryMessage(details);
    const encodedMessage = encodeURIComponent(waMessage);
    const waLink = `https://wa.me/20${STORE_PHONE.substring(1)}?text=${encodedMessage}`;
    
    setView('success');
    setCart([]);
    
    // Auto-open WhatsApp after a short delay
    setTimeout(() => {
      window.open(waLink, '_blank');
    }, 2000);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)} 
        onLogoClick={() => setView('shop')}
      />

      <main className="flex-1">
        {view === 'shop' && (
          <>
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center text-white overflow-hidden">
              <div className="absolute inset-0 bg-black/60 z-10" />
              <img 
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1600" 
                className="absolute inset-0 w-full h-full object-cover" 
                alt="Coffee Background"
              />
              <div className="relative z-20 container mx-auto px-4 text-center">
                <span className="inline-block bg-amber-900 text-xs font-bold px-4 py-1 rounded-full mb-4 uppercase tracking-[0.2em]">بني سويف - شارع المدارس</span>
                <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">بن الفيروز</h1>
                <p className="text-xl md:text-2xl font-medium max-w-2xl mx-auto opacity-90 leading-relaxed">
                  نحن لا نبيع القهوة فقط، نحن نقدم لك مزاجاً رائعاً في كل رشفة من أجود أنواع البن المحمص بعناية.
                </p>
                <button 
                  onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-8 bg-white text-amber-950 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-amber-50 transition shadow-xl"
                >
                  اطلب قهوتك الآن
                </button>
              </div>
            </section>

            {/* Features */}
            <section className="py-16 bg-white">
              <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex flex-col items-center text-center p-6 rounded-3xl bg-amber-50 border border-amber-100">
                  <div className="w-16 h-16 bg-amber-900 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg">
                    <Coffee size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">تحميص طازج</h3>
                  <p className="text-gray-600 text-sm">نحمص حبوبنا يومياً لضمان أعلى درجات النكهة والتركيز.</p>
                </div>
                <div className="flex flex-col items-center text-center p-6 rounded-3xl bg-amber-50 border border-amber-100">
                  <div className="w-16 h-16 bg-amber-900 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg">
                    <Smartphone size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">طلب سهل</h3>
                  <p className="text-gray-600 text-sm">اطلب عبر الموقع وسيتم تحويلك فوراً لمتابعة طلبك عبر الواتساب.</p>
                </div>
                <div className="flex flex-col items-center text-center p-6 rounded-3xl bg-amber-50 border border-amber-100">
                  <div className="w-16 h-16 bg-amber-900 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg">
                    <MapPin size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">توصيل سريع</h3>
                  <p className="text-gray-600 text-sm">توصيل منزلي لجميع أحياء بني سويف وشحن لجميع المحافظات.</p>
                </div>
              </div>
            </section>

            {/* Products Section */}
            <section id="products" className="py-20 container mx-auto px-4">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                <div>
                  <h2 className="text-4xl font-black text-gray-900 mb-2">قائمة الأصناف</h2>
                  <p className="text-gray-500">اختر نوعك المفضل وحدد الوزن الذي يناسبك</p>
                </div>
                <div className="flex gap-2">
                  <span className="bg-amber-100 text-amber-900 px-4 py-1 rounded-full text-xs font-bold">بني سويف</span>
                  <span className="bg-amber-100 text-amber-900 px-4 py-1 rounded-full text-xs font-bold">قهوة طازجة</span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {PRODUCTS.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={addToCart} 
                  />
                ))}
              </div>
            </section>
          </>
        )}

        {view === 'checkout' && (
          <CheckoutForm 
            cartItems={cart} 
            onCancel={() => setView('shop')}
            onSubmit={handleCheckout}
          />
        )}

        {view === 'success' && lastOrder && (
          <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 animate-bounce">
              <CheckCircle size={48} />
            </div>
            <h2 className="text-3xl font-black mb-4">شكراً لك، يا {lastOrder.customerName.split(' ')[0]}!</h2>
            <p className="text-gray-600 max-w-md mx-auto mb-8 leading-relaxed">
              تم تسجيل طلبك بنجاح. سنقوم الآن بفتح تطبيق الواتساب لإرسال تفاصيل الطلب والتأكيد معك بشكل نهائي.
            </p>
            <div className="flex flex-col gap-4 w-full max-w-sm">
              <button 
                onClick={() => {
                   const encodedMessage = encodeURIComponent(`أهلاً بن الفيروز، أنا ${lastOrder.customerName} وأريد تأكيد طلبي بقيمة ${lastOrder.total} ج.م`);
                   window.open(`https://wa.me/20${STORE_PHONE.substring(1)}?text=${encodedMessage}`, '_blank');
                }}
                className="bg-green-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-green-600/20"
              >
                فتح واتساب يدوياً
              </button>
              <button 
                onClick={() => setView('shop')}
                className="bg-gray-100 text-gray-700 py-4 rounded-2xl font-bold hover:bg-gray-200 transition"
              >
                العودة للرئيسية
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-amber-950 text-amber-50 pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <span className="text-amber-950 font-bold text-xl">ف</span>
                </div>
                <h2 className="text-2xl font-black">بن الفيروز</h2>
              </div>
              <p className="text-amber-200 text-sm leading-relaxed mb-6">
                متجر متخصص في أجود أنواع القهوة المحمصة في قلب مدينة بني سويف. نعتز بتقديم منتج عالي الجودة لعملائنا الكرام.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"><Facebook size={20} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"><Instagram size={20} /></a>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-6">تواصل معنا</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="text-amber-400 shrink-0" size={20} />
                  <span className="text-sm">{STORE_LOCATION}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Smartphone className="text-amber-400 shrink-0" size={20} />
                  <span className="text-sm">{STORE_PHONE}</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6">ساعات العمل</h3>
              <ul className="text-sm space-y-2 text-amber-200">
                <li className="flex justify-between"><span>السبت - الخميس:</span> <span>9:00 ص - 11:00 م</span></li>
                <li className="flex justify-between"><span>الجمعة:</span> <span>1:00 م - 11:00 م</span></li>
              </ul>
              <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10 text-xs text-center">
                نحن نخدم منطقة بني سويف الكبرى وشحن البريد المصري لجميع المحافظات.
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 text-center text-xs text-amber-400">
            &copy; {new Date().getFullYear()} بن الفيروز - جميع الحقوق محفوظة. صُمم بحب لعشاق القهوة في بني سويف.
          </div>
        </div>
      </footer>

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onRemove={removeFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setView('checkout');
        }}
      />
    </div>
  );
};

export default App;

import { CheckCircle } from 'lucide-react';
