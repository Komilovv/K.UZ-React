import i18n from "./i18n";

const aiTranslations = {
    en: {
        aiButton: "Get AI recommendation",
        aiTitle: "AI Beauty Advisor",
        aiSoonTitle: "Coming soon!",
        aiSoonText: "Soon our AI advisor will pick products for your skin type, tone, age and preferences.",
        aiClose: "Close",
    },
    uz: {
        aiButton: "AI tavsiyasini olish",
        aiTitle: "AI go‘zallik maslahatchisi",
        aiSoonTitle: "Tez orada!",
        aiSoonText: "Tez orada AI maslahatchimiz teri turingiz, rangingiz, yoshingiz va xohishlaringizga mos mahsulotlarni tanlab beradi.",
        aiClose: "Yopish",
    },
    ko: {
        aiButton: "AI 추천 받기",
        aiTitle: "AI 뷰티 어드바이저",
        aiSoonTitle: "곧 만나요!",
        aiSoonText: "곧 AI 어드바이저가 피부 타입, 피부 톤, 나이와 취향에 맞는 제품을 골라 드립니다.",
        aiClose: "닫기",
    },
    ar: {
        aiButton: "احصل على توصية الذكاء الاصطناعي",
        aiTitle: "مستشار الجمال الذكي",
        aiSoonTitle: "قريبًا!",
        aiSoonText: "قريبًا سيختار مستشارنا الذكي منتجات تناسب نوع بشرتك ولونها وعمرك وتفضيلاتك.",
        aiClose: "إغلاق",
    },
};

for (const [language, translations] of Object.entries(aiTranslations)) {
    i18n.addResourceBundle(language, "translation", translations, true, true);
}
