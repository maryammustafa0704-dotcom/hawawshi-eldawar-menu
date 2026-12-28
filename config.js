// =====================================================================
// إعدادات المنيو ولوحة التحكم — مرتبط تلقائيًا بـ Google Sheet
// =====================================================================

window.APP_CONFIG = {
  // 1) ربط Google Sheet (الطريقة الأسهل والمجانية 100%)
  // غيّر googleSheetId لو عملت جدول جديد
  googleSheetId: "1du0IKr0YPzqknPnRRR09zwh4k9mVC3oGX-9SPb6x0xU",
  googleSheetUrl: "https://docs.google.com/spreadsheets/d/1du0IKr0YPzqknPnRRR09zwh4k9mVC3oGX-9SPb6x0xU/edit",
  googleSheetItemsTab: "الأصناف",
  googleSheetSettingsTab: "الإعدادات",
  googleSheetItemsGid: "0",
  googleSheetSettingsGid: "2009574838",

  // اختياري: لو نشرت جدول CSV برابط مباشر (File → Share → Publish to web)
  sheetCsvUrl: "",

  // 2) اختياري: إعدادات Firebase (تُستخدم فقط لو حبيت قفل الأدمن بإيميل وباسورد عبر Firebase)
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    appId: ""
  },
  firestoreCollection: "menu",
  firestoreDoc: "store",

  // 3) البيانات الافتراضية للمطعم (بتظهر فورًا كنسخة احتياطية قبل تحميل الشيت)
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

window.isSheetConfigured = function () {
  var cfg = window.APP_CONFIG || {};
  return Boolean((cfg.googleSheetId && String(cfg.googleSheetId).trim()) || (cfg.sheetCsvUrl && String(cfg.sheetCsvUrl).trim()));
};

window.cloneDefaultMenu = function () {
  return JSON.parse(JSON.stringify(window.APP_CONFIG.defaultData));
};

window._normArDigits = function (s) {
  return String(s == null ? "" : s).replace(/[٠-٩]/g, function (d) {
    return "٠١٢٣٤٥٦٧٨٩".indexOf(d);
  });
};

window._parseArBool = function (val, fallback) {
  var s = String(val == null ? "" : val).trim().toLowerCase();
  if (!s) return fallback;
  if (/^(لا|لأ|خلصان|مغلق|غير متاح|مقفل|no|false|0|off|out)$/.test(s)) return false;
  if (/^(نعم|اه|أه|متاح|مفتوح|yes|true|1|on|in)$/.test(s)) return true;
  return fallback;
};

window.parseMenuCSV = function (text) {
  var t = String(text || "").replace(/^\uFEFF/, "");
  var rows = [[""]], q = false;
  for (var i = 0; i < t.length; i++) {
    var c = t[i], r = rows[rows.length - 1];
    if (c === '"') {
      if (q && t[i + 1] === '"') { r[r.length - 1] += '"'; i++; }
      else q = !q;
    } else if (c === "," && !q) {
      r.push("");
    } else if (c === "\n" && !q) {
      rows.push([""]);
    } else if (c !== "\r") {
      r[r.length - 1] += c;
    }
  }
  return rows.filter(function (row) {
    return row.some(function (cell) { return String(cell || "").trim() !== ""; });
  });
};

window._safeSheetImg = function (u) {
  var s = String(u || "").trim();
  if (!s) return "";
  return /^https?:\/\//i.test(s) ? s : "";
};

window.sheetCsvToMenuData = function (itemsCsv, settingsCsv) {
  var next = window.cloneDefaultMenu();
  var itemRows = window.parseMenuCSV(itemsCsv);
  if (itemRows.length >= 2) {
    var cats = [], catMap = {}, items = [];
    itemRows.slice(1).forEach(function (r, idx) {
      var cn = String(r[0] || "").trim();
      var nm = String(r[1] || "").trim();
      var ds = String(r[2] || "").trim();
      var pr = Number(window._normArDigits(r[3] || "").replace(/[^\d.]/g, ""));
      var avail = r.length > 4 ? window._parseArBool(r[4], true) : true;
      var img = r.length > 5 ? window._safeSheetImg(r[5]) : "";
      if (cn && nm && pr > 0) {
        if (!catMap[cn]) {
          catMap[cn] = "sc_" + cats.length;
          cats.push({ id: catMap[cn], name: cn });
        }
        items.push({ id: "si_" + idx, cat: catMap[cn], name: nm, desc: ds, price: pr, available: avail, img: img });
      }
    });
    if (items.length) {
      next.categories = cats;
      next.items = items;
    } else {
      return null;
    }
  } else {
    return null;
  }

  if (settingsCsv) {
    var sRows = window.parseMenuCSV(settingsCsv);
    var keyMap = {
      "اسم المطعم": "name",
      "الوصف": "tagline",
      "العنوان والمواعيد": "address",
      "العنوان": "address",
      "رقم الواتساب": "phone",
      "واتساب": "phone",
      "رسوم التوصيل": "deliveryFee",
      "إعلان أعلى المنيو": "notice",
      "اعلان": "notice",
      "إعلان": "notice",
      "مفتوح للطلبات": "isOpen",
      "رسالة الإغلاق": "closedMsg",
      "إظهار منيو تجريبي": "showDemoBadge"
    };
    sRows.slice(1).forEach(function (r) {
      var rawKey = String(r[0] || "").trim();
      var val = String(r[1] == null ? "" : r[1]).trim();
      var field = keyMap[rawKey];
      if (!field) return;
      if (field === "phone") {
        var ph = window._normArDigits(val).replace(/\D/g, "");
        if (ph) next.settings.phone = ph;
      } else if (field === "deliveryFee") {
        next.settings.deliveryFee = Math.max(0, Number(window._normArDigits(val).replace(/[^\d.]/g, "")) || 0);
      } else if (field === "isOpen" || field === "showDemoBadge") {
        next.settings[field] = window._parseArBool(val, next.settings[field]);
      } else {
        next.settings[field] = val;
      }
    });
  }
  return next;
};

window._fetchCsvStrict = function (url) {
  return fetch(url, { cache: "no-store" }).then(function (res) {
    if (!res.ok) throw new Error("HTTP_" + res.status);
    var ct = String(res.headers.get("content-type") || "").toLowerCase();
    return res.text().then(function (txt) {
      var trimmed = txt.trim();
      if (!trimmed || /^<!doctype|^<html/i.test(trimmed) || ct.indexOf("text/html") >= 0) {
        throw new Error("PRIVATE_OR_HTML");
      }
      return txt;
    });
  });
};

window.fetchSheetMenuData = function () {
  var cfg = window.APP_CONFIG || {};
  var id = String(cfg.googleSheetId || "").trim();
  var direct = String(cfg.sheetCsvUrl || "").trim();
  var ts = Date.now();

  if (!id && direct) {
    return window._fetchCsvStrict(direct).then(function (csv) {
      var data = window.sheetCsvToMenuData(csv, "");
      if (!data) throw new Error("EMPTY_ITEMS");
      return data;
    });
  }
  if (!id) return Promise.reject(new Error("NO_SHEET"));

  var itemsTab = cfg.googleSheetItemsTab || "الأصناف";
  var settingsTab = cfg.googleSheetSettingsTab || "الإعدادات";
  var itemsGid = cfg.googleSheetItemsGid || "0";
  var settingsGid = cfg.googleSheetSettingsGid || "";

  var itemsGviz = "https://docs.google.com/spreadsheets/d/" + id + "/gviz/tq?tqx=out:csv&headers=1&sheet=" + encodeURIComponent(itemsTab) + "&_=" + ts;
  var itemsExport = "https://docs.google.com/spreadsheets/d/" + id + "/export?format=csv&gid=" + encodeURIComponent(itemsGid) + "&_=" + ts;
  var settingsGviz = "https://docs.google.com/spreadsheets/d/" + id + "/gviz/tq?tqx=out:csv&headers=1&sheet=" + encodeURIComponent(settingsTab) + "&_=" + ts;
  var settingsExport = settingsGid ? ("https://docs.google.com/spreadsheets/d/" + id + "/export?format=csv&gid=" + encodeURIComponent(settingsGid) + "&_=" + ts) : "";

  var itemsPromise = window._fetchCsvStrict(itemsExport).catch(function () {
    return window._fetchCsvStrict(itemsGviz);
  });
  var settingsPromise = (settingsExport ? window._fetchCsvStrict(settingsExport).catch(function () {
    return window._fetchCsvStrict(settingsGviz);
  }) : window._fetchCsvStrict(settingsGviz)).catch(function () {
    return "";
  });

  return Promise.all([itemsPromise, settingsPromise]).then(function (pair) {
    var data = window.sheetCsvToMenuData(pair[0], pair[1]);
    if (!data) throw new Error("EMPTY_ITEMS");
    return data;
  });
};
