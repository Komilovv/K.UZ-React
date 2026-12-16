import i18n from "i18next";
import { initReactI18next } from "react-i18next";

export const languages = [
    { code: "en", label: "English" },
    { code: "uz", label: "O‘zbekcha" },
    { code: "ko", label: "한국어" },
    { code: "ar", label: "العربية" },
];

const resources = {
    en: { translation: { promo: "Free delivery on orders over ₩50,000", home: "Home", products: "Products", orders: "Orders", myPage: "My Page", help: "Help", login: "Login", signup: "Signup", search: "Search", account: "Account", basket: "Basket", heroTitle: "Beauty made simple", heroText: "Skin care, make-up and more, delivered to your door.", shopNow: "Shop now", newArrivals: "New arrivals", popular: "Popular", noNew: "No new products yet.", noPopular: "No popular products yet.", categories: "Categories", lowStock: "Low stock", outOfStock: "Out of stock", footerText: "Cosmetics for every day.", category: { MEN: "Men", WOMEN: "Women", MAKE_UP: "Make-up", SKIN_CARE: "Skin care", HAIR: "Hair", BODY: "Body" }, all: "All", noProducts: "No products found.", sort: { createdAt: "Newest", productViews: "Most popular", productPrice: "Price: low to high" }, loading: "Loading...", addToBasket: "Add to basket", delivery: "Delivery ₩3,000. Free on orders over ₩50,000.", username: "Username", phone: "Phone", password: "Password", logout: "Logout", welcome: "Welcome, {{name}}!", emptyBasket: "Your basket is empty.", delete: "Delete", items: "Items", deliveryFee: "Delivery", total: "Total", order: "Order", clear: "Clear basket", orderCreated: "Order created!", uploadImage: "Upload image", imageFormats: "JPG, JPEG or PNG only.", address: "Address", description: "About me", save: "Save", saved: "Saved!", points: "Points: {{points}}", faq: "FAQ", terms: "Terms", contact: "Contact", email: "Email" } },
    uz: { translation: { promo: "₩50,000 dan yuqori buyurtmalarga yetkazib berish bepul", home: "Bosh sahifa", products: "Mahsulotlar", orders: "Buyurtmalar", myPage: "Sahifam", help: "Yordam", login: "Kirish", signup: "Ro‘yxatdan o‘tish", search: "Qidirish", account: "Profil", basket: "Savat", heroTitle: "Go‘zallik oson", heroText: "Teri parvarishi, makiyaj va boshqalar eshigingizgacha yetkaziladi.", shopNow: "Xarid qilish", newArrivals: "Yangi mahsulotlar", popular: "Ommabop", noNew: "Hozircha yangi mahsulot yo‘q.", noPopular: "Hozircha ommabop mahsulot yo‘q.", categories: "Kategoriyalar", lowStock: "Kam qoldi", outOfStock: "Tugagan", footerText: "Har kunlik kosmetika.", category: { MEN: "Erkaklar", WOMEN: "Ayollar", MAKE_UP: "Makiyaj", SKIN_CARE: "Teri parvarishi", HAIR: "Soch", BODY: "Tana" }, all: "Barchasi", noProducts: "Mahsulot topilmadi.", sort: { createdAt: "Eng yangi", productViews: "Eng ommabop", productPrice: "Narx: arzonidan" }, loading: "Yuklanmoqda...", addToBasket: "Savatga qo‘shish", delivery: "Yetkazib berish ₩3,000. ₩50,000 dan yuqori buyurtmalarga bepul.", username: "Foydalanuvchi nomi", phone: "Telefon", password: "Parol", logout: "Chiqish", welcome: "Xush kelibsiz, {{name}}!", emptyBasket: "Savatingiz bo‘sh.", delete: "O‘chirish", items: "Mahsulotlar", deliveryFee: "Yetkazib berish", total: "Jami", order: "Buyurtma berish", clear: "Savatni tozalash", orderCreated: "Buyurtma yaratildi!", uploadImage: "Rasm yuklash", imageFormats: "Faqat JPG, JPEG yoki PNG.", address: "Manzil", description: "Men haqimda", save: "Saqlash", saved: "Saqlandi!", points: "Ballar: {{points}}", faq: "Savol-javob", terms: "Qoidalar", contact: "Aloqa", email: "Email" } },
    ko: { translation: { promo: "₩50,000 이상 주문 시 무료배송", home: "홈", products: "상품", orders: "주문", myPage: "마이페이지", help: "도움말", login: "로그인", signup: "회원가입", search: "검색", account: "내 계정", basket: "장바구니", heroTitle: "쉬워지는 아름다움", heroText: "스킨케어, 메이크업 등을 문 앞까지 배송해 드립니다.", shopNow: "지금 쇼핑하기", newArrivals: "신상품", popular: "인기 상품", noNew: "아직 신상품이 없습니다.", noPopular: "아직 인기 상품이 없습니다.", categories: "카테고리", lowStock: "품절 임박", outOfStock: "품절", footerText: "매일 쓰는 화장품.", category: { MEN: "남성", WOMEN: "여성", MAKE_UP: "메이크업", SKIN_CARE: "스킨케어", HAIR: "헤어", BODY: "바디" }, all: "전체", noProducts: "상품이 없습니다.", sort: { createdAt: "최신순", productViews: "인기순", productPrice: "낮은 가격순" }, loading: "불러오는 중...", addToBasket: "장바구니 담기", delivery: "배송비 ₩3,000. ₩50,000 이상 주문 시 무료.", username: "사용자 이름", phone: "전화번호", password: "비밀번호", logout: "로그아웃", welcome: "{{name}}님, 환영합니다!", emptyBasket: "장바구니가 비어 있습니다.", delete: "삭제", items: "상품 금액", deliveryFee: "배송비", total: "합계", order: "주문하기", clear: "장바구니 비우기", orderCreated: "주문이 완료되었습니다!", uploadImage: "이미지 업로드", imageFormats: "JPG, JPEG, PNG만 가능합니다.", address: "주소", description: "자기소개", save: "저장", saved: "저장되었습니다!", points: "포인트: {{points}}", faq: "자주 묻는 질문", terms: "이용약관", contact: "문의", email: "이메일" } },
    ar: { translation: { promo: "توصيل مجاني للطلبات بقيمة ₩50,000 أو أكثر", home: "الرئيسية", products: "المنتجات", orders: "الطلبات", myPage: "صفحتي", help: "المساعدة", login: "دخول", signup: "إنشاء حساب", search: "بحث", account: "حسابي", basket: "السلة", heroTitle: "الجمال ببساطة", heroText: "العناية بالبشرة والمكياج وأكثر، تصل إلى بابك.", shopNow: "تسوق الآن", newArrivals: "وصل حديثًا", popular: "الأكثر رواجًا", noNew: "لا توجد منتجات جديدة بعد.", noPopular: "لا توجد منتجات رائجة بعد.", categories: "الأقسام", lowStock: "كمية محدودة", outOfStock: "نفدت الكمية", footerText: "مستحضرات تجميل لكل يوم.", category: { MEN: "رجال", WOMEN: "نساء", MAKE_UP: "مكياج", SKIN_CARE: "العناية بالبشرة", HAIR: "الشعر", BODY: "الجسم" }, all: "الكل", noProducts: "لا توجد منتجات.", sort: { createdAt: "الأحدث", productViews: "الأكثر رواجًا", productPrice: "السعر: من الأقل" }, loading: "جارٍ التحميل...", addToBasket: "أضف إلى السلة", delivery: "التوصيل ₩3,000، ومجاني للطلبات بقيمة ₩50,000 أو أكثر.", username: "اسم المستخدم", phone: "الهاتف", password: "كلمة المرور", logout: "تسجيل الخروج", welcome: "أهلاً {{name}}!", emptyBasket: "سلتك فارغة.", delete: "حذف", items: "المنتجات", deliveryFee: "التوصيل", total: "الإجمالي", order: "اطلب", clear: "إفراغ السلة", orderCreated: "تم إنشاء الطلب!", uploadImage: "تحميل صورة", imageFormats: "JPG أو JPEG أو PNG فقط.", address: "العنوان", description: "نبذة عني", save: "حفظ", saved: "تم الحفظ!", points: "النقاط: {{points}}", faq: "الأسئلة الشائعة", terms: "الشروط", contact: "اتصل بنا", email: "البريد الإلكتروني" } },
};

// Arabic is written from right to left
const applyDirection = (lng: string) => {
    document.documentElement.lang = lng;
    document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
};

const savedLanguage = localStorage.getItem("language") ?? "en";

i18n.on("languageChanged", (lng) => {
    localStorage.setItem("language", lng);
    applyDirection(lng);
});

i18n.use(initReactI18next).init({
    resources,
    lng: savedLanguage,
    fallbackLng: "en",
    interpolation: { escapeValue: false },
});

export default i18n;
