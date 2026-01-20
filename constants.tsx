
import { ShippingRegion, PaymentMethod, Product } from './types';

export const STORE_PHONE = "01060045629";
export const STORE_LOCATION = "بني سويف - شارع المدارس متفرع من شارع صلاح سالم";

export const WEIGHT_OPTIONS = [125, 250, 375, 500, 1000, 2000];

export const SHIPPING_PRICES: Record<ShippingRegion, number> = {
  [ShippingRegion.BENI_SUEF_CITY]: 20,
  [ShippingRegion.EAST_NILE]: 0, // Agreed with customer
  [ShippingRegion.OTHER_GOVERNORATES]: 50, // Default for Egypt Post
};

// تم استخراج البيانات من الملف المرفق بدقة
export const PRODUCTS: Product[] = [
  // توليفات الفيروز المميزة (Blends)
  { id: 't1s', name: 'توليفة سوبر (سادة)', description: 'الخلطة الأساسية المتوازنة لعشاق الطعم النقي.', pricePerKg: 500, category: 'توليفات سادة', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800' },
  { id: 't1m', name: 'توليفة سوبر (محوج)', description: 'توليفة سوبر مع خلطة التحويجة المميزة.', pricePerKg: 540, category: 'توليفات محوجة', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800' },
  { id: 't2s', name: 'توليفة مخصوص (سادة)', description: 'تحميص خاص ونكهة عميقة.', pricePerKg: 520, category: 'توليفات سادة', image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=800' },
  { id: 't2m', name: 'توليفة مخصوص (محوج)', description: 'توليفة مخصوص مع إضافات عطرية غنية.', pricePerKg: 560, category: 'توليفات محوجة', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=800' },
  { id: 't3s', name: 'توليفة سبيشال (سادة)', description: 'درجة نقاء عالية وطعم مميز جداً.', pricePerKg: 540, category: 'توليفات سادة', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800' },
  { id: 't3m', name: 'توليفة سبيشال (محوج)', description: 'التجربة الأفخم من خلطات السبيشال المحوجة.', pricePerKg: 580, category: 'توليفات محوجة', image: 'https://images.unsplash.com/photo-1506372023823-741c83b836fe?q=80&w=800' },
  { id: 't4s', name: 'توليفة إكسترا (سادة)', description: 'بن فاخر منتقى بعناية فائقة.', pricePerKg: 560, category: 'توليفات سادة', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800' },
  { id: 't4m', name: 'توليفة إكسترا (محوج)', description: 'أقوى نكهة مع أفضل تحويجة ملوكي.', pricePerKg: 600, category: 'توليفات محوجة', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800' },
  { id: 't5s', name: 'توليفة العميد (سادة)', description: 'طعم كلاسيكي أصيل.', pricePerKg: 65, category: 'توليفات سادة', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800' },
  { id: 't5m', name: 'توليفة العميد (محوج)', description: 'نكهة العميد العريقة مع التحويجة.', pricePerKg: 125, category: 'توليفات محوجة', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=800' },
  { id: 't6s', name: 'توليفة الفيروز (سادة)', description: 'خلطتنا الخاصة جداً، فخر إنتاجنا.', pricePerKg: 580, category: 'توليفات سادة', image: 'https://images.unsplash.com/photo-1506372023823-741c83b836fe?q=80&w=800' },
  { id: 't6m', name: 'توليفة الفيروز (محوج)', description: 'مزاج الفيروز الأصلي مع خلطة البهارات السرية.', pricePerKg: 620, category: 'توليفات محوجة', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800' },
  { id: 't7s', name: 'أرابيكا (سادة)', description: 'بن أرابيكا 100% لنكهة غنية وقوام رائع.', pricePerKg: 620, category: 'توليفات سادة', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=800' },
  { id: 't7m', name: 'أرابيكا (محوج)', description: 'أفخر أنواع الأرابيكا مع التحويجة.', pricePerKg: 660, category: 'توليفات محوجة', image: 'https://images.unsplash.com/photo-1506372023823-741c83b836fe?q=80&w=800' },
  { id: 't8s', name: 'بن غامق جداً (سادة)', description: 'لعشاق القهوة القوية جداً والمرارة الغنية.', pricePerKg: 540, category: 'توليفات سادة', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800' },
  { id: 't8m', name: 'بن غامق جداً (محوج)', description: 'بن غامق مع تحويجة قوية.', pricePerKg: 580, category: 'توليفات محوجة', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800' },

  // أصناف عالمية (Single Origin)
  { id: 'u1s', name: 'بن برازيلي (سادة)', description: 'أكثر أنواع البن شهرة، طعم متوازن.', pricePerKg: 560, category: 'بن عالمي', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800' },
  { id: 'u1m', name: 'بن برازيلي (محوج)', description: 'البن البرازيلي الأصلي مع التحويجة.', pricePerKg: 600, category: 'بن عالمي', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800' },
  { id: 'u2s', name: 'بن حبشي (سادة)', description: 'بن إثيوبي عالي الحموضة ونكهة فاكهية.', pricePerKg: 600, category: 'بن عالمي', image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=800' },
  { id: 'u2m', name: 'بن حبشي (محوج)', description: 'البن الحبشي الفاخر مع التحويجة.', pricePerKg: 640, category: 'بن عالمي', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=800' },
  { id: 'u3s', name: 'بن كولومبي (سادة)', description: 'قوام ثقيل وطعم غني ومميز.', pricePerKg: 860, category: 'بن عالمي', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800' },
  { id: 'u4s', name: 'بن مكسيكي (سادة)', description: 'نكهة خفيفة وحلوة قليلاً.', pricePerKg: 1000, category: 'بن عالمي', image: 'https://images.unsplash.com/photo-1506372023823-741c83b836fe?q=80&w=800' },
  { id: 'u4m', name: 'بن مكسيكي (محوج)', description: 'البن المكسيكي مع خلطة التحويجة.', pricePerKg: 1040, category: 'بن عالمي', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800' },
  { id: 'u5s', name: 'بن كوستاريكي (سادة)', description: 'جودة عالمية وطعم لا ينسى.', pricePerKg: 740, category: 'بن عالمي', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800' },
  { id: 'u5m', name: 'بن كوستاريكي (محوج)', description: 'البن الكوستاريكي مع التحويجة.', pricePerKg: 780, category: 'بن عالمي', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=800' },
  { id: 'u6s', name: 'بن هندوراسي (سادة)', description: 'نكهة أرضية غنية ودافئة.', pricePerKg: 740, category: 'بن عالمي', image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=800' },
  { id: 'u6m', name: 'بن هندوراسي (محوج)', description: 'البن الهندوراسي مع التحويجة.', pricePerKg: 780, category: 'بن عالمي', image: 'https://images.unsplash.com/photo-1506372023823-741c83b836fe?q=80&w=800' },
  { id: 'u7s', name: 'بن يمني (سادة)', description: 'ملك القهوة العربية، طعم تراثي أصيل.', pricePerKg: 1000, category: 'بن عالمي', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800' },
  { id: 'u7m', name: 'بن يمني (محوج)', description: 'البن اليمني الفاخر مع التحويجة الملوكي.', pricePerKg: 1040, category: 'بن عالمي', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800' },
  { id: 'u8s', name: 'بن بابوا غينيا (سادة)', description: 'نكهة استوائية فريدة.', pricePerKg: 1000, category: 'بن عالمي', image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=800' },
  { id: 'u8m', name: 'بن بابوا غينيا (محوج)', description: 'البن الغيني مع التحويجة.', pricePerKg: 1040, category: 'بن عالمي', image: 'https://images.unsplash.com/photo-1506372023823-741c83b836fe?q=80&w=800' },

  // أنواع أخرى ونكهات (Others & Flavors)
  { id: 'o1', name: 'بن إسبريسو', description: 'خلطة مخصصة لمكائن الإسبريسو، رغوة غنية.', pricePerKg: 720, category: 'تخصصي', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800' },
  { id: 'o2', name: 'قهوة فرنساوي', description: 'خلطة ناعمة ومميزة بالحليب المجفف.', pricePerKg: 540, category: 'نكهات وميكسات', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800' },
  { id: 'o3', name: 'قهوة بالبندق', description: 'رائحة ونكهة البندق المحمص الرائعة.', pricePerKg: 540, category: 'نكهات وميكسات', image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=800' },
  { id: 'o4', name: 'قهوة بقطع البندق', description: 'تجربة فريدة مع قطع البندق الحقيقية.', pricePerKg: 920, category: 'نكهات وميكسات', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=800' },
  { id: 'o5', name: 'قهوة بالفانيليا', description: 'نكهة الفانيليا الهادئة مع البن المحمص.', pricePerKg: 540, category: 'نكهات وميكسات', image: 'https://images.unsplash.com/photo-1506372023823-741c83b836fe?q=80&w=800' },
  { id: 'o6', name: 'قهوة بالكراميل', description: 'حلاوة الكراميل مع مرارة البن الموزونة.', pricePerKg: 540, category: 'نكهات وميكسات', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800' },
  { id: 'o7', name: 'قهوة بالشوكولاتة', description: 'مزيج رائع لمحبي الموكا والشوكولاتة.', pricePerKg: 540, category: 'نكهات وميكسات', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800' },
  { id: 'o8', name: 'كوفي ميكس', description: 'تحضير سريع وطعم مثالي.', pricePerKg: 560, category: 'نكهات وميكسات', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800' },
  { id: 'o9', name: 'كابتشينو فانيليا', description: 'رغوة كثيفة مع نكهة الفانيليا.', pricePerKg: 560, category: 'نكهات وميكسات', image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=800' },
  { id: 'o10', name: 'كابتشينو بندق', description: 'رغوة كثيفة مع نكهة البندق.', pricePerKg: 560, category: 'نكهات وميكسات', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=800' },
  { id: 'o11', name: 'كابتشينو كراميل', description: 'رغوة كثيفة مع نكهة الكراميل.', pricePerKg: 560, category: 'نكهات وميكسات', image: 'https://images.unsplash.com/photo-1506372023823-741c83b836fe?q=80&w=800' },
  { id: 'o12', name: 'كابتشينو شوكولاتة', description: 'رغوة كثيفة مع طعم الشوكولاتة.', pricePerKg: 560, category: 'نكهات وميكسات', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800' },
  { id: 'o13', name: 'قهوة تخسيس', description: 'تركيبة خاصة للمساعدة في حرق الدهون.', pricePerKg: 560, category: 'تخصصي', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800' },
  { id: 'o14', name: 'قهوة عربي', description: 'القهوة العربية الأصيلة بخلطتها التقليدية.', pricePerKg: 720, category: 'تخصصي', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800' },
];

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  [PaymentMethod.CASH_ON_DELIVERY]: 'دفع عند الاستلام',
  [PaymentMethod.VODAFONE_CASH]: 'فودافون كاش',
  [PaymentMethod.INSTAPAY]: 'إنستا باي'
};

export const REGION_LABELS: Record<ShippingRegion, string> = {
  [ShippingRegion.BENI_SUEF_CITY]: 'بني سويف (داخل المدينة)',
  [ShippingRegion.EAST_NILE]: 'شرق النيل (اتفاق خاص)',
  [ShippingRegion.OTHER_GOVERNORATES]: 'محافظة أخرى (البريد المصري)'
};
