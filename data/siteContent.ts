export type Service = {
  name: string; tagline: string; duration?: string; originalPrice?: string;
  price?: string; features: string[]; note?: string; featured?: boolean;
  pricingGroups?: { label: string; basic: string; advanced: string }[];
  addOns?: { name: string; price: string }[];
};

export type PortfolioItem = { id: number; title: string; category: string; image: string; alt: string };

export const assetPath = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const siteContent = {
  brand: {
    name: "RS Makeup Studio",
    tagline: "Makeup・Hair Styling・Beauty Lesson",
    description: "自然、乾淨、精緻的客製妝髮設計",
  },
  links: {
    line: "https://lin.ee/5HBprFv",
    instagram: "https://www.instagram.com/rs_makeup1013?igsh=MThvYWRoZmVoZzBneg%3D%3D&utm_source=qr",
    serviceBooking: "https://go.hotcake.app/g/6F0M7J?locale=zh-TW",
  },
  nav: [
    ["關於 RS", "#about"], ["妝髮服務", "#services"], ["彩妝課程", "#lesson"],
    ["作品", "#portfolio"], ["預約須知", "#faq"], ["聯絡預約", "#contact"]
  ],
  services: [
    {
      name: "精緻妝髮", tagline: "適合聚餐、約會、生日、面試等場合", duration: "服務時長約 90 分鐘", originalPrice: "NT$2,500", price: "NT$2,000",
      features: ["基礎妝前保養與清透底妝", "輪廓修容、腮紅與局部遮瑕", "客製化眉型調整", "多層次眼影、內外眼線與睫毛膏", "臥蠶、唇型與唇色調整", "電棒造型或簡約綁髮"],
      note: "眼型調整、雙眼皮貼與假睫毛可另外加購。"
    },
    {
      name: "專業妝髮", tagline: "適合重要活動、正式拍攝、指定風格，或對造型完整度要求較高的場合", duration: "服務時長約 120 分鐘", originalPrice: "NT$3,500", price: "NT$2,800", featured: true,
      features: ["妝前保養與校正型底妝", "結構式修容、分區遮瑕與立體腮紅", "依五官比例設計眉型", "多層次眼影、內外眼線與睫毛加強", "眼型比例與鏡頭效果處理", "唇型與色彩層次設計", "完整髮型、電棒、盤髮或綁髮造型"],
      note: "包含假睫毛與雙眼皮貼，可依活動、服裝與拍攝需求進行整體設計。"
    },
    {
      name: "單妝容", tagline: "自然精緻妝感，不含髮型設計", duration: "服務時長約 45 分鐘", price: "NT$1,000",
      features: ["基礎妝前保養與清透底妝", "輪廓修容、腮紅與局部遮瑕", "客製化眉型調整", "多層次眼影、內外眼線與睫毛膏", "臥蠶、唇型與唇色調整"],
      note: "不包含修眉、假睫毛、雙眼皮貼與髮型服務。"
    },
    {
      name: "男生造型", tagline: "打造乾淨俐落的日常或正式造型", price: "NT$800",
      features: ["精緻修眉", "遮瑕（黑眼圈、痘痘、痘疤、鬍青等）", "髮型整理"]
    },
    {
      name: "單髮型", tagline: "依髮長與造型難度選擇適合方案",
      pricingGroups: [
        { label: "短髮（肩上）", basic: "NT$500", advanced: "NT$700" },
        { label: "中長髮（肩下～胸上）", basic: "NT$600", advanced: "NT$800" },
        { label: "長髮（胸下）", basic: "NT$700", advanced: "NT$900" }
      ],
      features: ["基礎造型｜基礎吹整、簡易整理、順直、電棒捲度", "進階造型｜盤髮、編髮、半頭造型等"],
      addOns: [
        { name: "緞帶", price: "+NT$100" },
        { name: "貼飾（金箔、珍珠、水鑽等）", price: "+NT$50" },
        { name: "一對金屬扣", price: "+NT$50" },
        { name: "鮮花", price: "+NT$500" }
      ]
    }
  ] satisfies Service[],
  lesson: {
    features: ["個人膚況與五官分析", "半臉示範與半臉實作", "自備彩妝品檢視", "底妝、眉型、眼妝與修容調整", "課後練習建議", "線上問題回覆", "客製化教材圖卡"],
    prices: [["第一堂體驗", "NT$2,800"], ["後續單堂", "NT$3,000"], ["三堂完整課程", "NT$8,200"]]
  },
  portfolio: [
    [1, "自然輕透精緻妝容（加購睫毛）", "精緻妝髮", "/images/portfolio-1.jpg"],
    [2, "韓系柔霧妝感", "專業妝髮", "/images/portfolio-2.jpg"],
    [3, "上鏡感專業妝髮", "專業妝髮", "/images/portfolio-3.jpg"],
    [5, "法式古典美學寫真", "寫真", "/images/portfolio-5.jpg"],
    [6, "約會光澤精緻妝容（加購睫毛）", "精緻妝髮", "/images/portfolio-6.jpg"],
    [11, "冬日雪境寫真", "寫真", "/images/portfolio-11.jpg"],
    [12, "美式寫真（男）", "寫真", "/images/portfolio-12.jpg"],
    [13, "液態金屬未來感寫真", "寫真", "/images/portfolio-13.jpg"],
    [14, "暗黑浪漫寫真", "寫真", "/images/portfolio-14.jpg"],
    [15, "韓系清新寫真", "寫真", "/images/portfolio-15.jpg"],
    [16, "節慶主題寫真", "寫真", "/images/portfolio-16.jpg"],
    [17, "韓系質感寫真", "寫真", "/images/portfolio-17.jpg"],
    [18, "復古時尚寫真", "寫真", "/images/portfolio-18.jpg"],
    [19, "韓系氛圍寫真", "寫真", "/images/portfolio-19.jpg"],
    [20, "復古甜酷寫真", "寫真", "/images/portfolio-20.jpg"],
    [21, "韓系千金感造型", "專業妝髮", "/images/portfolio-21.jpg"]
  ].map(([id, title, category, image]) => ({ id: Number(id), title: String(title), category: String(category), image: assetPath(image ? String(image) : `/images/portfolio-${id}.svg`), alt: `${title}妝髮作品` })) satisfies PortfolioItem[],
  process: [
    ["加入 LINE 或 Instagram 私訊", "先告訴我們想預約的服務。"],
    ["提供預約資訊", "提供日期、時間、地點與服務需求。"],
    ["確認方案與支付訂金", "確認細節後依指示完成訂金。"],
    ["完成預約", "當日安心前來或等待到府服務。"]
  ],
  faqs: [
    ["預約需要提供哪些資料", "請提供姓名、聯絡方式、日期、希望完成時間、服務地點、人數、場合與想預約的方案。"],
    ["是否可以指定妝容風格或提供參考圖片？", "可以唷！預約時歡迎加入官方 LINE，傳送自己喜歡的妝造照片提供參考唷！我也會依膚況、五官、服裝與場合提供建議。"],
    ["是否有提供到府服務？", "有提供到府服務唷♡ 到府費用會依照服務地點與距離另外報價，請加入官方 LINE 並提供服務地址，會為您確認實際到府費用唷～"],
    ["是否有包含假睫毛跟雙眼皮貼呢？", "專業妝髮有包含假睫毛與雙眼皮貼唷！精緻妝髮不包含假睫毛與雙眼皮貼，如有需要可以額外加購～"],
    ["預約成立與定金", "預約確認後，請於 24 小時內支付定金 NT$500。完成付款後，視為預約成立並保留該時段，定金將於服務當日折抵總金額。未於期限內完成付款，系統將自動取消預約。"],
    ["取消與改期規則", "定金一經支付，恕不退還。如需更改日期，請於預約日前 3 日（含）告知，提供一次調整機會。預約日前 3 日內取消、更改或未到，定金將不予退還。"],
    ["服務時間與遲到", "各項服務時長為預估時間，實際完成時間將依膚況、髮量與造型複雜度調整。若因個人因素遲到，服務時間將不另行延長，仍以原預約時段結束。遲到超過 15 分鐘，將視當日情況調整服務內容或取消，定金恕不退還。"],
    ["是否可以只預約單妝或單髮", "單妝容服務時長約 50 分鐘～60 分鐘。可先提出需求，我們會依當日檔期、造型複雜度與服務地點個別報價。"]
  ],
  testimonials: [1, 2, 3, 4, 5, 6, 7, 8].map(index => ({
    image: assetPath(`/images/testimonial-${index}.jpg`),
    alt: `客人回饋截圖 ${index}`
  }))
};

export const portfolioCategories = ["全部", "精緻妝髮", "專業妝髮", "寫真"];
