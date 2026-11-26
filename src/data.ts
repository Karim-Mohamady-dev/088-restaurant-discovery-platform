export type Item = {
  id: string; cat: string; icon: string; price: number; priceNoteEn: string; priceNoteAr: string;
  rating: number; reviews: number; locationEn: string; locationAr: string;
  titleEn: string; titleAr: string; descEn: string; descAr: string; detailEn: string; detailAr: string;
  metaEn: string; metaAr: string; tagEn?: string; tagAr?: string; date?: string; providerEn?: string; providerAr?: string;
}

export const PROJECT = { slug: "088-restaurant-discovery-platform", accent: "#c2410c", tint: "#fdeee5", icon: "fork", kind: "restaurants" as 'assets' | 'services' | 'realestate' | 'events' | 'restaurants' }

export const CATEGORIES = [
  { id: "italian", icon: "bowl", labelEn: "Italian", labelAr: "إيطالي" },
  { id: "levantine", icon: "fork", labelEn: "Levantine", labelAr: "شامي" },
  { id: "asian", icon: "bowl", labelEn: "Asian", labelAr: "آسيوي" },
  { id: "cafe", icon: "sparkle", labelEn: "Cafes", labelAr: "مقاهي" },
] as const

export const PRICE_BANDS = [
  { id: "under15", min: 0, max: 14.99, labelEn: "Under $15", labelAr: "أقل من 15 دولاراً" },
  { id: "15to30", min: 15, max: 30, labelEn: "$15 to $30", labelAr: "من 15 إلى 30 دولاراً" },
  { id: "over30", min: 30.01, max: 100000, labelEn: "Over $30", labelAr: "أكثر من 30 دولاراً" },
] as const

export const ITEMS: Item[] = [
  {
    id: "d1", cat: "italian", icon: "bowl", price: 24.5, priceNoteEn: "avg per person", priceNoteAr: "متوسط للشخص",
    rating: 4.8, reviews: 312, locationEn: "Downtown", locationAr: "وسط المدينة",
    titleEn: "Osteria Verde", titleAr: "أوستيريا فيردي", descEn: "A warm Italian kitchen with fresh pasta and a wood oven.", descAr: "مطبخ إيطالي دافئ بمعكرونة طازجة وفرن خشبي.",
    detailEn: "Fresh pasta daily, wood oven pizzas, open 12:00 to 23:00. Sample reviews mention the truffle pasta.", detailAr: "معكرونة طازجة يومياً وبيتزا بالفرن الخشبي ومفتوح من 12:00 إلى 23:00. المراجعات التجريبية تذكر معكرونة الكمأة.", metaEn: "Open 12:00 to 23:00, pasta and pizza", metaAr: "مفتوح 12:00 إلى 23:00، معكرونة وبيتزا",
    tagEn: "Popular", tagAr: "شائع",
  },
  {
    id: "d2", cat: "levantine", icon: "fork", price: 18.75, priceNoteEn: "avg per person", priceNoteAr: "متوسط للشخص",
    rating: 4.9, reviews: 428, locationEn: "Old town", locationAr: "المدينة القديمة",
    titleEn: "Beit Zaytoun", titleAr: "بيت زيتون", descEn: "Levantine mezze, grills and fresh bread from the oven.", descAr: "مزة شامية ومشويات وخبز طازج من الفرن.",
    detailEn: "Mezze sharing plates, mixed grill, open 11:00 to 23:30. Sample reviews mention the hummus.", detailAr: "أطباق مزة للمشاركة ومشويات مشكلة ومفتوح من 11:00 إلى 23:30. المراجعات التجريبية تذكر الحمص.", metaEn: "Open 11:00 to 23:30, mezze and grill", metaAr: "مفتوح 11:00 إلى 23:30، مزة ومشويات",
    tagEn: "Top rated", tagAr: "الأعلى تقييماً",
  },
  {
    id: "d3", cat: "asian", icon: "bowl", price: 21.0, priceNoteEn: "avg per person", priceNoteAr: "متوسط للشخص",
    rating: 4.7, reviews: 256, locationEn: "Riverside", locationAr: "حي النهر",
    titleEn: "Noodle House Kyo", titleAr: "نودل هاوس كيو", descEn: "Hand pulled noodles, dumplings and small plates.", descAr: "نودلز مسحوبة باليد ودمبلينغ وأطباق صغيرة.",
    detailEn: "Noodles made to order, open 11:30 to 22:00. Sample reviews mention the spicy ramen.", detailAr: "نودلز تُحضر عند الطلب ومفتوح من 11:30 إلى 22:00. المراجعات التجريبية تذكر الرامن الحار.", metaEn: "Open 11:30 to 22:00, noodles and dumplings", metaAr: "مفتوح 11:30 إلى 22:00، نودلز ودمبلينغ",
  },
  {
    id: "d4", cat: "cafe", icon: "sparkle", price: 12.5, priceNoteEn: "avg per person", priceNoteAr: "متوسط للشخص",
    rating: 4.6, reviews: 189, locationEn: "University district", locationAr: "حي الجامعة",
    titleEn: "Cafe Nour", titleAr: "مقهى نور", descEn: "A quiet cafe with good coffee, pastries and workspace tables.", descAr: "مقهى هادئ بقهوة جيدة ومعجنات وطاولات عمل.",
    detailEn: "Specialty coffee, fresh pastries, open 08:00 to 20:00. Sample reviews mention the quiet corner tables.", detailAr: "قهوة مختصة ومعجنات طازجة ومفتوح من 08:00 إلى 20:00. المراجعات التجريبية تذكر طاولات الزاوية الهادئة.", metaEn: "Open 08:00 to 20:00, coffee and pastries", metaAr: "مفتوح 08:00 إلى 20:00، قهوة ومعجنات",
  },
  {
    id: "d5", cat: "italian", icon: "bowl", price: 32.99, priceNoteEn: "avg per person", priceNoteAr: "متوسط للشخص",
    rating: 4.8, reviews: 174, locationEn: "Northside", locationAr: "الحي الشمالي",
    titleEn: "Trattoria Luna", titleAr: "تراتوريا لونا", descEn: "A family trattoria with risotto, seafood and a small wine list.", descAr: "تراتوريا عائلية بريزوتو ومأكولات بحرية وقائمة نبيذ صغيرة.",
    detailEn: "Risotto and seafood, open 12:30 to 23:00. Sample reviews mention the sea bass.", detailAr: "ريزوتو ومأكولات بحرية ومفتوح من 12:30 إلى 23:00. المراجعات التجريبية تذكر القاروص.", metaEn: "Open 12:30 to 23:00, risotto and seafood", metaAr: "مفتوح 12:30 إلى 23:00، ريزوتو ومأكولات بحرية",
  },
  {
    id: "d6", cat: "levantine", icon: "fork", price: 15.25, priceNoteEn: "avg per person", priceNoteAr: "متوسط للشخص",
    rating: 4.5, reviews: 203, locationEn: "Downtown", locationAr: "وسط المدينة",
    titleEn: "Falafel Darna", titleAr: "فلافل دارنا", descEn: "Crisp falafel, shawarma and fresh juices, quick and casual.", descAr: "فلافل مقرمشة وشاورما وعصائر طازجة، سريع وعفوي.",
    detailEn: "Counter service, open 09:00 to 00:00. Sample reviews mention the falafel wrap.", detailAr: "خدمة عند الطاولة ومفتوح من 09:00 إلى 00:00. المراجعات التجريبية تذكر ساندويتش الفلافل.", metaEn: "Open 09:00 to 00:00, quick bites", metaAr: "مفتوح 09:00 إلى 00:00، وجبات سريعة",
  },
  {
    id: "d7", cat: "asian", icon: "bowl", price: 28.5, priceNoteEn: "avg per person", priceNoteAr: "متوسط للشخص",
    rating: 4.7, reviews: 167, locationEn: "Downtown", locationAr: "وسط المدينة",
    titleEn: "Sushi Bar Hana", titleAr: "سوشي بار هانا", descEn: "A small sushi bar with an omakase counter and set menus.", descAr: "بار سوشي صغير بطاولة أوماكاسي وقوائم ثابتة.",
    detailEn: "Omakase counter, set menus, open 17:00 to 23:00. Sample reviews mention the chef counter.", detailAr: "طاولة أوماكاسي وقوائم ثابتة ومفتوح من 17:00 إلى 23:00. المراجعات التجريبية تذكر طاولة الشيف.", metaEn: "Open 17:00 to 23:00, omakase", metaAr: "مفتوح 17:00 إلى 23:00، أوماكاسي",
    tagEn: "Chef counter", tagAr: "طاولة الشيف",
  },
  {
    id: "d8", cat: "cafe", icon: "sparkle", price: 9.99, priceNoteEn: "avg per person", priceNoteAr: "متوسط للشخص",
    rating: 4.4, reviews: 98, locationEn: "Riverside", locationAr: "حي النهر",
    titleEn: "Riverside Roasters", titleAr: "ريفيرسايد روسترس", descEn: "A roastery cafe by the river with brunch on weekends.", descAr: "مقهى محمصة بجانب النهر مع فطور متأخر في عطلة الأسبوع.",
    detailEn: "House roast, weekend brunch, open 07:30 to 18:00. Sample reviews mention the riverside seats.", detailAr: "تحميص خاص وفطور متأخر في عطلة الأسبوع ومفتوح من 07:30 إلى 18:00. المراجعات التجريبية تذكر مقاعد النهر.", metaEn: "Open 07:30 to 18:00, brunch weekends", metaAr: "مفتوح 07:30 إلى 18:00، فطور عطلة الأسبوع",
  },
  {
    id: "d9", cat: "levantine", icon: "fork", price: 22.75, priceNoteEn: "avg per person", priceNoteAr: "متوسط للشخص",
    rating: 4.8, reviews: 241, locationEn: "Northside", locationAr: "الحي الشمالي",
    titleEn: "Dar Al Ward", titleAr: "دار الورد", descEn: "A garden restaurant serving Levantine classics and grills.", descAr: "مطعم حديقة يقدم كلاسيكيات شامية ومشويات.",
    detailEn: "Garden seating, mixed grill, open 12:00 to 00:00. Sample reviews mention the garden at sunset.", detailAr: "جلسات حديقة ومشويات مشكلة ومفتوح من 12:00 إلى 00:00. المراجعات التجريبية تذكر الحديقة عند الغروب.", metaEn: "Open 12:00 to 00:00, garden seating", metaAr: "مفتوح 12:00 إلى 00:00، جلسات حديقة",
    tagEn: "Garden", tagAr: "حديقة",
  },
]
