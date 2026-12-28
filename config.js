// =====================================================================
// إعدادات المنيو ولوحة التحكم — غيّر البيانات الافتراضية أو اربط Firebase من هنا
// =====================================================================

window.APP_CONFIG = {
  // 1) إعدادات Firebase (مجانية على باقة Spark بدون بطاقة بنكية)
  // بعد إنشاء المشروع على console.firebase.google.com، الصق بياناته هنا
  // وطالما projectId فاضي، لوحة التحكم بتشتغل في "وضع المعاينة المحلي" للتجربة الفورية.
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    appId: ""
  },

  // اختياري: اسم الـ collection/doc في Firestore (اتركه كما هو)
  firestoreCollection: "menu",
  firestoreDoc: "store",

  // اختياري: رابط Google Sheet CSV احتياطي (يُستخدم فقط لو Firebase غير مفعّل)
  sheetCsvUrl: "",

  // 2) البيانات الافتراضية للمطعم (تُستخدم قبل أول حفظ في السحابة)
  defaultData: {
    settings: {
      name: "حواوشي الدوّار",
      tagline: "مشويات على الفحم وحواوشي وطواجن",
      address: "شارع شبرا، شبرا الخيمة. يوميًا من ١٢ الظهر لـ٢ بعد نص الليل",
      phone: "201281723411",
      deliveryFee: 0,
      notice: "",
      isOpen: true,
      closedMsg: "المطعم مغلق حاليًا لاستقبال الطلبات. تقدر تتصفح المنيو ونستقبلك في مواعيد العمل.",
      showDemoBadge: true
    },
    categories: [
      { id: "c1", name: "المشويات" },
      { id: "c2", name: "الطواجن" },
      { id: "c3", name: "الحواوشي والساندوتشات" },
      { id: "c4", name: "المقبلات" },
      { id: "c5", name: "المشروبات" }
    ],
    items: [
      { id: "i1", cat: "c1", name: "كباب ضاني", desc: "سيخ ١٥٠ جم، على الفحم", price: 150, available: true, img: "" },
      { id: "i2", cat: "c1", name: "كفتة مشوية", desc: "سيخ ١٥٠ جم، تتبيلة بلدي", price: 100, available: true, img: "" },
      { id: "i3", cat: "c1", name: "شيش طاووق", desc: "سيخ ١٣٥ جم، متبل زبادي", price: 85, available: true, img: "" },
      { id: "i4", cat: "c1", name: "ريش ضاني", desc: "بالكيلو", price: 1150, available: true, img: "" },
      { id: "i5", cat: "c1", name: "فرخة مشوية", desc: "فرخة كاملة مع خبز وسلطة", price: 220, available: true, img: "" },

      { id: "i6", cat: "c2", name: "طاجن بامية باللحمة", desc: "مع أرز", price: 220, available: true, img: "" },
      { id: "i7", cat: "c2", name: "طاجن ملوخية سادة", desc: "", price: 140, available: true, img: "" },
      { id: "i8", cat: "c2", name: "طاجن ملوخية بالفراخ", desc: "", price: 140, available: true, img: "" },
      { id: "i9", cat: "c2", name: "طاجن عكاوي", desc: "مع أرز", price: 220, available: true, img: "" },
      { id: "i10", cat: "c2", name: "طاجن بطاطس باللحمة", desc: "مع أرز", price: 205, available: true, img: "" },

      { id: "i11", cat: "c3", name: "حواوشي سادة", desc: "لحمة مفرومة بالخضار", price: 95, available: true, img: "" },
      { id: "i12", cat: "c3", name: "حواوشي بالجبنة", desc: "موتزاريلا ورومي", price: 110, available: true, img: "" },
      { id: "i13", cat: "c3", name: "ساندوتش كفتة", desc: "عيش بلدي وسلطة", price: 75, available: true, img: "" },
      { id: "i14", cat: "c3", name: "ساندوتش كبدة", desc: "إسكندراني", price: 70, available: true, img: "" },
      { id: "i15", cat: "c3", name: "ساندوتش شيش", desc: "مع طحينة", price: 70, available: true, img: "" },

      { id: "i16", cat: "c4", name: "طحينة", desc: "طبق صغير", price: 25, available: true, img: "" },
      { id: "i17", cat: "c4", name: "سلطة خضرا", desc: "طبق", price: 30, available: true, img: "" },
      { id: "i18", cat: "c4", name: "بابا غنوج", desc: "طبق صغير", price: 40, available: true, img: "" },

      { id: "i19", cat: "c5", name: "مياه", desc: "٦٠٠ مل", price: 15, available: true, img: "" },
      { id: "i20", cat: "c5", name: "بيبسي", desc: "علبة", price: 25, available: true, img: "" },
      { id: "i21", cat: "c5", name: "شاي", desc: "كوباية", price: 20, available: true, img: "" }
    ]
  }
};

window.isCloudConfigured = function () {
  var fb = (window.APP_CONFIG && window.APP_CONFIG.firebase) || {};
  return Boolean(fb.apiKey && fb.projectId && fb.authDomain && fb.appId);
};

window.cloneDefaultMenu = function () {
  return JSON.parse(JSON.stringify(window.APP_CONFIG.defaultData));
};
