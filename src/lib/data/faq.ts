export interface Faq {
    question: string;
    answer: string;
}

export const faq: Record<string, Faq[]> = {
    en: [
        { question: "How much is delivery?", answer: "Delivery is ₩3,000. It is free on orders of ₩50,000 or more." },
        { question: "Do I need an account to order?", answer: "Yes. You can fill your basket as a guest, but you need to log in to order." },
        { question: "Can I cancel my order?", answer: "Yes, while it is paused. Open Orders and press Cancel. After payment it can't be cancelled there." },
        { question: "How do I follow my order?", answer: "Open Orders: paused, in process and finished. Press Receive when your parcel arrives." },
        { question: "What are points?", answer: "You get 1 point for every paid order. Your points are shown on My Page." },
    ],
    uz: [
        { question: "Yetkazib berish qancha turadi?", answer: "Yetkazib berish ₩3,000. ₩50,000 va undan yuqori buyurtmalarga bepul." },
        { question: "Buyurtma berish uchun akkaunt kerakmi?", answer: "Ha. Savatni mehmon sifatida to‘ldirishingiz mumkin, lekin buyurtma uchun tizimga kirish kerak." },
        { question: "Buyurtmani bekor qilsam bo‘ladimi?", answer: "Ha, u kutilayotgan holatda bo‘lsa. Buyurtmalar sahifasida Bekor qilish tugmasini bosing. To‘lovdan keyin u yerda bekor qilib bo‘lmaydi." },
        { question: "Buyurtmamni qanday kuzataman?", answer: "Buyurtmalar sahifasini oching: kutilmoqda, jarayonda va yakunlangan. Posilka kelganda qabul qilganingizni tasdiqlang." },
        { question: "Ballar nima?", answer: "Har bir to‘langan buyurtma uchun 1 ball olasiz. Ballaringiz Mening sahifamda ko‘rinadi." },
    ],
    ko: [
        { question: "배송비는 얼마인가요?", answer: "배송비는 ₩3,000이며, ₩50,000 이상 주문 시 무료입니다." },
        { question: "주문하려면 계정이 필요한가요?", answer: "네. 비회원도 장바구니에 담을 수 있지만 주문하려면 로그인해야 합니다." },
        { question: "주문을 취소할 수 있나요?", answer: "대기 중인 주문은 가능합니다. 주문 페이지에서 취소를 누르세요. 결제 후에는 그곳에서 취소할 수 없습니다." },
        { question: "주문 상태는 어떻게 확인하나요?", answer: "주문 페이지에서 대기 중, 처리 중, 완료를 확인하세요. 상품을 받으면 수령 확인을 누르세요." },
        { question: "포인트는 무엇인가요?", answer: "결제한 주문마다 1포인트가 적립되며 마이페이지에서 확인할 수 있습니다." },
    ],
    ar: [
        { question: "كم تكلفة التوصيل؟", answer: "تكلفة التوصيل ₩3,000، وهو مجاني للطلبات بقيمة ₩50,000 أو أكثر." },
        { question: "هل أحتاج إلى حساب للطلب؟", answer: "نعم. يمكنك ملء السلة كزائر، لكن يجب تسجيل الدخول لإتمام الطلب." },
        { question: "هل يمكنني إلغاء طلبي؟", answer: "نعم، ما دام معلّقًا. افتح الطلبات واضغط إلغاء. لا يمكن إلغاؤه من هناك بعد الدفع." },
        { question: "كيف أتابع طلبي؟", answer: "افتح الطلبات: معلّق، قيد المعالجة، ومكتمل. أكّد الاستلام عند وصول الطرد." },
        { question: "ما هي النقاط؟", answer: "تحصل على نقطة واحدة لكل طلب مدفوع، وتظهر نقاطك في صفحتي." },
    ],
};
