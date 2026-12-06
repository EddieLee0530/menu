// =============================================
//  菜單資料 — 只需要改這個檔案
//  圖片放在 images/ 資料夾，檔名要和 img 一樣
//  tags 可用: "spicy"(辣) "veg"(素) "new"(新品) "rec"(推薦)
// =============================================

const SHOP = {
  name: { zh: "第三市場大麵羹", en: "Third Market Da Mian Geng", ja: "第三市場 大麺羹", ko: "제3시장 다몐겅" },
  note: {
    zh: "價格為新台幣・按 + 選擇數量，完成後將點餐明細給店員看",
    en: "Prices in NT$ · Tap + to choose, then show your order to the staff",
    ja: "価格は台湾ドル（NT$）です・＋で数量を選び、注文内容をスタッフにお見せください",
    ko: "가격은 대만 달러(NT$)입니다 · +를 눌러 수량을 고른 후 주문 내역을 직원에게 보여주세요"
  },
  currency: "NT$"
};

const CATEGORIES = [
  { id: "noodle", name: { zh: "麵類", en: "Noodles", ja: "麺類", ko: "면 요리" } },
  { id: "side",   name: { zh: "小菜", en: "Meats & Greens", ja: "おかず", ko: "반찬" } },
  { id: "braise", name: { zh: "滷味", en: "Braised Sides", ja: "煮込み（滷味）", ko: "간장 조림 (루웨이)" } }
];

const MENU = [
  // ---------- 麵類 ----------
  { cat: "noodle", price: 40, img: "da-mian-geng.jpg", tags: [],
    name: { zh: "大麵焿", en: "Thick Noodle Soup (Da Mian Geng)", ja: "大麺羹（ダーミエンゲン）", ko: "다몐겅 (굵은 면 수프)" },
    desc: { zh: "", en: "Thick noodles in a savory broth", ja: "太麺入りの旨みスープ麺", ko: "굵은 면이 들어간 감칠맛 나는 국물 면" } },
  { cat: "noodle", price: 40, img: "yangchun-noodles.jpg", tags: [],
    name: { zh: "陽春麵（乾）", en: "Dry Noodles (Yang Chun Mian)", ja: "陽春麺（汁なし）", ko: "양춘면 (국물 없는 비빔면)" },
    desc: { zh: "", en: "Simple noodles tossed with sauce, no soup", ja: "シンプルな和え麺、スープなし", ko: "양념에 비벼 먹는 담백한 면, 국물 없음" } },

  // ---------- 小菜 ----------
  { cat: "side", price: 40, img: "greens.jpg", tags: [],
    name: { zh: "燙青菜", en: "Blanched Greens", ja: "茹で青菜", ko: "데친 채소" },
    desc: { zh: "自種青菜", en: "Vegetables we grow ourselves", ja: "自家栽培の野菜", ko: "직접 재배한 채소" } },
  { cat: "side", price: 40, img: "pork-cheek.jpg", tags: [],
    name: { zh: "嘴邊肉", en: "Pork Cheek", ja: "豚ほほ肉", ko: "돼지 볼살" },
    desc: { zh: "一份", en: "", ja: "", ko: "" } },
  { cat: "side", price: 40, img: "pork-shank.jpg", tags: [],
    name: { zh: "腱子肉", en: "Pork Shank", ja: "豚すね肉", ko: "돼지 사태" },
    desc: { zh: "一份", en: "", ja: "", ko: "" } },
  { cat: "side", price: 40, img: "pork-intestine.jpg", tags: [],
    name: { zh: "粉腸", en: "Pork Small Intestine", ja: "豚の小腸（フェンチャン）", ko: "돼지 소창" },
    desc: { zh: "一份", en: "", ja: "", ko: "" } },

  // ---------- 滷味 ----------
  { cat: "braise", price: 15, img: "dried-tofu.jpg", tags: [],
    name: { zh: "豆干", en: "Dried Tofu", ja: "押し豆腐（豆干）", ko: "건두부" },
    desc: { zh: "一份", en: "", ja: "", ko: "" } },
  { cat: "braise", price: 10, img: "tofu-skin.jpg", tags: [],
    name: { zh: "豆皮", en: "Tofu Skin", ja: "湯葉", ko: "두부피" },
    desc: { zh: "一份", en: "", ja: "", ko: "" } },
  { cat: "braise", price: 15, img: "tofu-pouch.jpg", tags: [],
    name: { zh: "豆包", en: "Fried Tofu Skin Roll", ja: "揚げ湯葉", ko: "튀긴 두부피 말이" },
    desc: { zh: "一份", en: "", ja: "", ko: "" } },
  { cat: "braise", price: 15, img: "fried-tofu.jpg", tags: [],
    name: { zh: "油豆腐", en: "Fried Tofu", ja: "厚揚げ", ko: "튀긴 두부" },
    desc: { zh: "一份", en: "", ja: "", ko: "" } },
  { cat: "braise", price: 15, img: "pork-balls.jpg", tags: [],
    name: { zh: "貢丸（二粒）", en: "Pork Balls (2 pcs)", ja: "豚肉団子（2個）", ko: "돼지고기 완자 (2개)" },
    desc: { zh: "", en: "", ja: "", ko: "" } },
  { cat: "braise", price: 15, img: "braised-egg.jpg", tags: [],
    name: { zh: "滷蛋", en: "Braised Egg", ja: "煮卵", ko: "간장 조림 달걀" },
    desc: { zh: "一份", en: "", ja: "", ko: "" } },
  { cat: "braise", price: 10, img: "kelp.jpg", tags: [],
    name: { zh: "海帶", en: "Kelp", ja: "昆布", ko: "다시마" },
    desc: { zh: "一份", en: "", ja: "", ko: "" } },
  { cat: "braise", price: 30, img: "shiitake.jpg", tags: [],
    name: { zh: "冬菇", en: "Shiitake Mushroom", ja: "椎茸", ko: "표고버섯" },
    desc: { zh: "一份", en: "", ja: "", ko: "" } }
];
