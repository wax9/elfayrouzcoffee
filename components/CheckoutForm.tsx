
import React, { useState } from 'react';
import { OrderDetails, ShippingRegion, PaymentMethod, CartItem } from '../types';
import { REGION_LABELS, PAYMENT_LABELS, SHIPPING_PRICES } from '../constants';
import { CheckCircle, Truck, CreditCard, User, Phone, MapPin } from 'lucide-react';

interface CheckoutFormProps {
  cartItems: CartItem[];
  onSubmit: (details: OrderDetails) => void;
  onCancel: () => void;
}

export const CheckoutForm: React.FC<CheckoutFormProps> = ({ cartItems, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    region: ShippingRegion.BENI_SUEF_CITY,
    address: '',
    paymentMethod: PaymentMethod.CASH_ON_DELIVERY
  });

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingFee = SHIPPING_PRICES[formData.region];
  const total = subtotal + shippingFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.customerName || !formData.customerPhone || !formData.address) {
      alert("يرجى ملء جميع البيانات المطلوبة");
      return;
    }
    onSubmit({
      ...formData,
      items: cartItems,
      subtotal,
      shippingFee,
      total
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="mb-8">
        <button 
          onClick={onCancel}
          className="text-gray-500 hover:text-amber-900 flex items-center gap-1 transition font-medium"
        >
          <ArrowLeft size={18} className="rotate-180" />
          <span>العودة للتسوق</span>
        </button>
        <h2 className="text-3xl font-black text-gray-900 mt-4">إتمام الطلب</h2>
        <p className="text-gray-500">يرجى إدخال تفاصيل التوصيل لنقوم بتجهيز بن الفيروز لك</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2 mb-4 text-amber-900">
                <User size={20} />
                <span>بيانات العميل</span>
              </h3>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">الاسم بالكامل *</label>
                <input 
                  type="text" 
                  required
                  placeholder="محمد أحمد علي"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-900 focus:ring-1 focus:ring-amber-900 outline-none transition"
                  value={formData.customerName}
                  onChange={e => setFormData(prev => ({ ...prev, customerName: e.target.value }))}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">رقم الهاتف (واتساب) *</label>
                <input 
                  type="tel" 
                  required
                  placeholder="01xxxxxxxxx"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-900 focus:ring-1 focus:ring-amber-900 outline-none transition"
                  value={formData.customerPhone}
                  onChange={e => setFormData(prev => ({ ...prev, customerPhone: e.target.value }))}
                />
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2 mb-4 text-amber-900">
                <Truck size={20} />
                <span>طريقة التوصيل</span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {Object.values(ShippingRegion).map(region => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, region }))}
                    className={`p-4 rounded-2xl border text-sm font-bold transition flex flex-col items-center gap-2 text-center ${
                      formData.region === region 
                        ? 'bg-amber-50 border-amber-900 text-amber-900' 
                        : 'bg-white border-gray-200 text-gray-600 hover:border-amber-300'
                    }`}
                  >
                    <span>{REGION_LABELS[region]}</span>
                    <span className="text-xs font-normal">
                      {SHIPPING_PRICES[region] > 0 ? `${SHIPPING_PRICES[region]} ج.م` : 'اتفاق خاص'}
                    </span>
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1 flex items-center gap-1">
                  <MapPin size={16} />
                  العنوان بالتفصيل *
                </label>
                <textarea 
                  required
                  placeholder="اسم الشارع، رقم المنزل، علامة مميزة..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-900 focus:ring-1 focus:ring-amber-900 outline-none transition h-24 resize-none"
                  value={formData.address}
                  onChange={e => setFormData(prev => ({ ...prev, address: e.target.value }))}
                />
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2 mb-4 text-amber-900">
                <CreditCard size={20} />
                <span>وسيلة الدفع</span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {Object.values(PaymentMethod).map(method => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, paymentMethod: method }))}
                    className={`p-4 rounded-2xl border text-sm font-bold transition flex flex-col items-center gap-2 ${
                      formData.paymentMethod === method 
                        ? 'bg-amber-50 border-amber-900 text-amber-900' 
                        : 'bg-white border-gray-200 text-gray-600 hover:border-amber-300'
                    }`}
                  >
                    <span>{PAYMENT_LABELS[method]}</span>
                  </button>
                ))}
              </div>
              
              {formData.paymentMethod !== PaymentMethod.CASH_ON_DELIVERY && (
                <div className="p-4 bg-blue-50 text-blue-800 rounded-2xl text-sm border border-blue-100">
                  يرجى تحويل المبلغ وتصوير إيصال الدفع لإرساله عبر الواتساب بعد إتمام الطلب.
                </div>
              )}
            </div>

            <button 
              type="submit"
              className="w-full bg-amber-900 text-white py-5 rounded-3xl font-black text-xl flex items-center justify-center gap-3 hover:bg-amber-800 transition shadow-xl shadow-amber-900/30"
            >
              <CheckCircle size={28} />
              <span>تأكيد طلب القهوة</span>
            </button>
          </form>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
            <h3 className="text-lg font-bold mb-4 border-b pb-2">ملخص الطلب</h3>
            <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-1">
              {cartItems.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <div className="flex-1">
                    <span className="font-bold block">{item.name}</span>
                    <span className="text-gray-500">{item.weightGrams}جم × {item.quantity}</span>
                  </div>
                  <span className="font-bold">{item.price * item.quantity} ج.م</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t pt-4">
              <div className="flex justify-between text-gray-600">
                <span>المجموع الفرعي:</span>
                <span>{subtotal} ج.م</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>مصاريف الشحن:</span>
                <span>{shippingFee > 0 ? `${shippingFee} ج.م` : 'اتفاق خاص'}</span>
              </div>
              <div className="flex justify-between text-xl font-black text-amber-900 pt-2 border-t">
                <span>الإجمالي:</span>
                <span>{total} ج.م</span>
              </div>
            </div>
            
            <div className="mt-6 flex items-start gap-2 text-xs text-gray-400">
              <div className="mt-1"><CheckCircle size={12} /></div>
              <p>بمجرد الضغط على تأكيد، سيتم تحويلك لإرسال تفاصيل الطلب عبر الواتساب للتواصل النهائي.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import { ArrowLeft } from 'lucide-react';
