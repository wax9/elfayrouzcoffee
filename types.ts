
export enum ShippingRegion {
  BENI_SUEF_CITY = 'BENI_SUEF_CITY',
  EAST_NILE = 'EAST_NILE',
  OTHER_GOVERNORATES = 'OTHER_GOVERNORATES'
}

export enum PaymentMethod {
  CASH_ON_DELIVERY = 'CASH_ON_DELIVERY',
  VODAFONE_CASH = 'VODAFONE_CASH',
  INSTAPAY = 'INSTAPAY'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  pricePerKg: number;
  image: string;
  category: string;
}

export interface CartItem {
  productId: string;
  name: string;
  weightGrams: number;
  price: number;
  quantity: number;
}

export interface OrderDetails {
  customerName: string;
  customerPhone: string;
  region: ShippingRegion;
  address: string;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
}
