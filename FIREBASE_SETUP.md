# دليل تفعيل لوحة التحكم السحابية (Firebase — مجانًا)

لوحة التحكم [`admin.html`](./admin.html) شغالة فورًا دلوقتي في **وضع المعاينة المحلي** (على نفس الجهاز).  
عشان التعديلات تظهر لكل العملاء أونلاين ولوحة التحكم تتقفل بإيميل وباسورد لصاحب المحل، نفّذ الخطوات دي **مرة واحدة فقط** (بتاخد 3 دقايق ومجانية تمامًا بدون بطاقة بنكية):

---

## 1. إنشاء مشروع Firebase مجاني
1. افتح [console.firebase.google.com](https://console.firebase.google.com/) وسجّل بحساب Google.
2. اضغط **Create a project** واكتب اسم المطعم (مثلاً `hawawshi-eldawar`).
3. عطّل Google Analytics (اختياري) واضغط **Create project**.

---

## 2. تفعيل حساب صاحب المحل (Authentication)
1. من القائمة الجانبية اختار **Build → Authentication → Get started**.
2. من **Sign-in method** فعّل **Email/Password** واضغط **Save**.
3. ادخل تبويب **Users → Add user** واكتب **الإيميل وكلمة السر** اللي صاحب المحل هيسجّل بيهم دخول.

---

## 3. تفعيل قاعدة البيانات وحمايتها (Firestore Database)
1. من القائمة الجانبية اختار **Build → Firestore Database → Create database**.
2. اختار أقرب منطقة (مثل `europe-west`) وابدأ في **Production mode**.
3. ادخل تبويب **Rules** واستبدل النص بالآتي (وغيّر `OWNER_EMAIL@gmail.com` لإيميل صاحب المحل):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /menu/{docId} {
      allow read: if true;
      allow write: if request.auth != null
        && request.auth.token.email == "OWNER_EMAIL@gmail.com";
    }
  }
}
```
4. اضغط **Publish**.

---

## 4. ربط الموقع بـ Firebase (`config.js`)
1. من **Project Settings** (علامة الترس) → تحت **Your apps** اضغط أيقونة الويب **`</>`**.
2. سمّ التطبيق واضغط **Register app**.
3. انسخ الـ 4 قيم وحطّهم في ملف [`config.js`](./config.js) داخل `firebase`:

```javascript
firebase: {
  apiKey: "AIzaSy...",
  authDomain: "hawawshi-eldawar.firebaseapp.com",
  projectId: "hawawshi-eldawar",
  appId: "1:123456789:web:abcdef"
}
```
4. احفظ الملف وارفعه على GitHub (`main`) — وخلاص!

---

## 5. بعد الربط
- **رابط المنيو (للعملاء / الـ QR):** `https://maryammustafa0704-dotcom.github.io/hawawshi-eldawar-menu/`
- **رابط لوحة التحكم (لصاحب المحل):** `https://maryammustafa0704-dotcom.github.io/hawawshi-eldawar-menu/admin.html`
- أول ما صاحب المحل يسجّل دخول ويضغط **«حفظ ونشر»**، المنيو كله بيتحفظ في السحابة ويظهر فورًا لكل العملاء بدون ما تغيّر الـ QR.
- لو عندك صور كتير جدًا، الأفضل تستخدم روابط صور خارجية (URL) بدل رفع صور كتير جوه المستند (اللوحة فيها عدّاد حجم عشان تعرف دايمًا).
