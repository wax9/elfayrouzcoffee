
import { GoogleGenAI } from "@google/genai";
import { OrderDetails } from "../types";

export const generateOrderSummaryMessage = async (order: OrderDetails): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const itemsText = order.items.map(item => `- ${item.name} (${item.weightGrams}جم) x ${item.quantity}`).join('\n');
  
  const prompt = `
    أنت مساعد ذكي لمتجر "بن الفيروز". قم بصياغة رسالة واتساب احترافية وودودة للعميل ولصاحب المتجر بناءً على تفاصيل الطلب التالية:
    اسم العميل: ${order.customerName}
    رقم الهاتف: ${order.customerPhone}
    المنطقة: ${order.region}
    العنوان: ${order.address}
    وسيلة الدفع: ${order.paymentMethod}
    المنتجات:
    ${itemsText}
    الإجمالي: ${order.total} جنيه مصري
    
    اجعل الرسالة منظمة، تحتوي على إيموجي مناسب للقهوة، وتوضح الخطوات القادمة (التواصل للتأكيد).
    اكتب الرسالة بالعامية المصرية المهذبة.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "تم تسجيل طلبك بنجاح! سنتواصل معك قريباً.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return `طلب جديد من ${order.customerName}\nالهاتف: ${order.customerPhone}\nالمنتجات:\n${itemsText}\nالإجمالي: ${order.total} ج.م`;
  }
};
