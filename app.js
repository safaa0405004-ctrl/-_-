// ملف مبسّط للمبتدئين مع تعليق على كل سطر بالعربي
// ضعي هذا الملف في صفحة HTML بعد تعريف window.PRODUCTS و window.Cart و window.formatPrice

// نفّذ الدالة init بعدما يُحمّل الـ DOM (لضمان وجود العناصر في الصفحة)
document.addEventListener('DOMContentLoaded', init);

// دالة التشغيل الرئيسية التي تستدعي كل وظائف الصفحة
function init() {
  setYear();               // يعرض السنة الحالية في العنصر id="year"
  renderFeatured();        // يعرض أول 8 منتجات في featured-grid
  setupShopGrid();         // يهيئ شبكة المتجر مع الفلاتر
  setupFormsValidation();  // يربط تحقق النماذج (forms)
  renderCheckoutSummary(); // يعرض ملخّص السلة في صفحة الدفع (إن وُجد)
  setupTrackButton();      // يهيئ زر التتبع
}

/* -----------------------------------------
   1) ضع السنة الحالية في العنصر الذي id="year"
   ----------------------------------------- */
function setYear() {
  var el = document.getElementById('year');    // جلب العنصر
  if (el) el.textContent = new Date().getFullYear(); // إذا موجود ضع السنة (مثلاً 2025)
}

/* -----------------------------------------
   دالة مساعدة تبني HTML لبطاقة منتج (مبسط)
   ----------------------------------------- */
function cardHtml(product, index) {
  // نعيد سلسلة HTML بسيطة للبطاقة؛ نستخدم escapeHtml لحماية النصوص
  return ''
    + '<div class="col">'
      + '<div class="card h-100 card-product">'
        + '<img src="' + (product.img || '') + '" class="card-img-top" alt="' + escapeHtml(product.title) + '">'
        + '<div class="card-body d-flex flex-column">'
          + '<div class="d-flex justify-content-between align-items-start mb-2">'
            + '<span class="badge rounded-pill bg-secondary">' + escapeHtml(product.category) + '</span>'
            + '<span class="price">' + (window.formatPrice ? window.formatPrice(product.price) : product.price) + '</span>'
          + '</div>'
          + '<h6 class="card-title">' + escapeHtml(product.title) + '</h6>'
          + '<div class="mt-auto d-flex justify-content-between align-items-center">'
            // زر الإضافة يحمل data-index بدل تمرير كائن كامل داخل onclick
            + '<button class="btn btn-sm btn-outline-primary btn-add" data-index="' + index + '">'
              + '<i class="fa-solid fa-cart-plus"></i>'
            + '</button>'
            + '<a class="btn btn-sm btn-outline-light" href="cart.html">اذهب الى السلة </a>'
          + '</div>'
        + '</div>'
      + '</div>'
    + '</div>';
}

/* -----------------------------------------
   دالة بسيطة لهروب النص (تمنع إدخال HTML خبيث)
   ----------------------------------------- */
function escapeHtml(str) {
  if (!str) return '';                    // إن لم يكن نص أعد سلسلة فارغة
  return String(str)
    .replace(/&/g, '&amp;')               // استبدال & بـ &amp;
    .replace(/</g, '&lt;')                // استبدال < بـ &lt;
    .replace(/>/g, '&gt;')                // استبدال > بـ &gt;
    .replace(/"/g, '&quot;')              // استبدال " بـ &quot;
    .replace(/'/g, '&#39;');              // استبدال ' بـ &#39;
}

/* -----------------------------------------
   عرض أول 8 منتجات في featured-grid
   ----------------------------------------- */
function renderFeatured() {
  var fg = document.getElementById('featured-grid'); // جلب العنصر
  if (!fg || !window.PRODUCTS) return;               // إن لم يوجد أو PRODUCTS غير معرف انسحب
  var html = '';                                     // متغير لبناء HTML
  var limit = Math.min(8, window.PRODUCTS.length);   // حد أقصى 8 منتجات أو أقل إن لم تكن متوفرة
  for (var i = 0; i < limit; i++) {
    html += cardHtml(window.PRODUCTS[i], i);         // أضف بطاقة كل منتج
  }
  fg.innerHTML = html;                               // ضع HTML داخل العنصر
  attachAddButtons(fg);                              // اربط أزرار "إضافة" داخل العنصر
}

/* -----------------------------------------
   إعداد شبكة المتجر مع فلتر السعر والفئة
   ----------------------------------------- */
function setupShopGrid() {
  var sg = document.getElementById('shop-grid');         // عنصر شبكة المتجر
  if (!sg || !window.PRODUCTS) return;                  // إن لم يوجد انسحب

  var priceRange = document.getElementById('filter-price'); // عنصر شريط السعر (input type=range)
  var priceVal = document.getElementById('price-val');      // عنصر لعرض قيمة السعر الحالية
  var catSel = document.getElementById('filter-category');  // select لاختيار الفئة

  function render() {
    var maxPrice = priceRange ? Number(priceRange.value || 4000) : 4000; // قيمة السعر الحالية
    if (priceVal && window.formatPrice) priceVal.textContent = window.formatPrice(maxPrice); // عرض السعر بصيغة العملة إن وُجدت الدالة
    var cat = catSel ? catSel.value : '';                   // الفئة المختارة (إن وُجدت)
    var html = '';                                          // بناء HTML للمنتجات المتوافقة
    for (var i = 0; i < window.PRODUCTS.length; i++) {
      var p = window.PRODUCTS[i];
      // احتفظ بالمنتجات التي سعرها أقل أو يساوي maxPrice وتطابق الفئة إن اختيرت
      if (p.price <= maxPrice && (!cat || p.category === cat)) {
        html += cardHtml(p, i);
      }
    }
    sg.innerHTML = html;           // ضع النتائج في شبكة المتجر
    attachAddButtons(sg);          // اربط أزرار الإضافة للنتائج الجديدة
  }

  if (priceRange) priceRange.addEventListener('input', render); // حدث عند تغيير شريط السعر
  if (catSel) catSel.addEventListener('change', render);        // حدث عند تغيير الفئة
  if (priceRange) priceRange.value = priceRange.value || 4000;  // ضبط قيمة افتراضية لشريط السعر
  render(); // عرض أولي
}

/* -----------------------------------------
   ربط أزرار "إضافة إلى السلة" بعد إنشاء HTML
   ----------------------------------------- */
function attachAddButtons(container) {
  var buttons = container.querySelectorAll('.btn-add'); // كل الأزرار داخل الحاوية
  for (var i = 0; i < buttons.length; i++) {
    (function(btn) {
      btn.addEventListener('click', function() {        // عند النقر على زر الإضافة
        var idx = Number(btn.getAttribute('data-index')); // اقرأ الفهرس المخزن
        var prod = window.PRODUCTS && window.PRODUCTS[idx]; // احصل على المنتج من القائمة
        if (prod && window.Cart && typeof window.Cart.add === 'function') {
          window.Cart.add(prod);        // أضف المنتج إلى Cart عبر Cart.add(product)
          renderCheckoutSummary();      // حدّث ملخّص السلة بعد الإضافة
        } else {
          console.warn('Cart.add أو المنتج غير متوفر'); // تحذير لو Cart غير موجودة
        }
      });
    })(buttons[i]);
  }
}

/* -----------------------------------------
   تحقق بسيط من النماذج التي تحمل novalidate
   ----------------------------------------- */
function setupFormsValidation() {
  var forms = document.querySelectorAll('form[novalidate]'); // جميع الفورمات التي لديها novalidate
  for (var i = 0; i < forms.length; i++) {
    (function(form) {
      form.addEventListener('submit', function(e) {          // عند محاولة الإرسال
        if (!form.checkValidity()) {                         // إذا الفورم غير صالح
          e.preventDefault();                                // إلغِ الإرسال
          e.stopPropagation();                               // أوقف انتشار الحدث
        }
        form.classList.add('was-validated');                 // أضف الكلاس لإظهار رسائل الأخطاء (Bootstrap)
      });
    })(forms[i]);
  }
}

/* -----------------------------------------
   عرض ملخّص السلة (summary-list و summary-total)
   ----------------------------------------- */
function renderCheckoutSummary() {
  var sumList = document.getElementById('summary-list');   // عنصر قائمة العناصر
  var sumTotal = document.getElementById('summary-total'); // عنصر المجموع الكلّي
  if (!sumList || !sumTotal || !window.Cart) return;       // إن لم توجد العناصر أو Cart انسحب

  var items = (typeof window.Cart.list === 'function') ? window.Cart.list() : []; // جلب العناصر من Cart.list()

  var html = '';
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    var qty = it.qty || 1;                             // الكمية أو 1 إن لم تُحدد
    var linePrice = qty * (it.price || 0);             // حساب سعر السطر
    html += '<li class="list-group-item d-flex justify-content-between">'
          + '<span>' + escapeHtml(it.title) + ' × ' + qty + '</span>'
          + '<span>' + (window.formatPrice ? window.formatPrice(linePrice) : linePrice) + '</span>'
          + '</li>';
  }
  sumList.innerHTML = html;                             // ضع العناصر في HTML

  var total = (typeof window.Cart.total === 'function') ? window.Cart.total() : 0; // جلب المجموع من Cart.total()
  sumTotal.textContent = window.formatPrice ? window.formatPrice(total) : total;  // عرض المجموع بصيغة العملة إن وُجدت الدالة
}

// شاشة منبقة عند ادخال المستخدم تسجيل دخول

document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('login-form');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault(); // منع الإرسال الحقيقي

      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
      }

      // إظهار النافذة المنبثقة
      var modal = new bootstrap.Modal(document.getElementById('loginModal'));
      modal.show();

      // (اختياري) تحويل لصفحة أخرى بعد ثانيتين
      // setTimeout(() => { window.location.href = 'index.html'; }, 2000);
    });
  }
});




document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("checkout-form");
  const cartCount = document.getElementById("cart-count");
  const summaryList = document.getElementById("summary-list");
  const summaryTotal = document.getElementById("summary-total");
  const invoiceContent = document.getElementById("invoice-content");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    // جمع بيانات المستخدم
    const fn = document.getElementById("fn").value;
    const ln = document.getElementById("ln").value;
    const addr = document.getElementById("addr").value;
    const city = document.getElementById("city").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const pay = document.getElementById("pay").value;

    // جمع ملخص الطلب
    const items = Array.from(summaryList.querySelectorAll("li")).map(li => li.textContent);
    const total = summaryTotal.textContent;

    // بناء الفاتورة
    invoiceContent.innerHTML = `
      <h5 class="mb-3">✅ تم تأكيد الطلب بنجاح</h5>
      <p><strong>الاسم:</strong> ${fn} ${ln}</p>
      <p><strong>العنوان:</strong> ${addr}, ${city}</p>
      <p><strong>البريد الإلكتروني:</strong> ${email}</p>
      <p><strong>الهاتف:</strong> ${phone}</p>
      <p><strong>طريقة الدفع:</strong> ${pay}</p>
      <hr>
      <h6>المنتجات:</h6>
      <ul>
        ${items.map(item => `<li>${item}</li>`).join("")}
      </ul>
      <p class="fw-bold">الإجمالي: ${total}</p>
    `;

    // عرض النافذة المنبثقة
    const orderModal = new bootstrap.Modal(document.getElementById("orderModal"));
    orderModal.show();

    // تصفير النموذج والسلة
    form.reset();
    form.classList.remove("was-validated");
    cartCount.textContent = "0";
    summaryList.innerHTML = "";
    summaryTotal.textContent = "$0.00";
  });
});



            // نموذج تواصل، فالرسالة الأنسب بعد الضغط على زر "إرسال" هي تأكيد أن البيانات وصلت وأنه سيتم التواصل مع المستخدم لاحقًا.
           document.addEventListener("DOMContentLoaded", () => {
              const form = document.getElementById("contact-form");

             form.addEventListener("submit", (e) => {
               e.preventDefault(); // منع إعادة تحميل الصفحة

               // التحقق من صحة الحقول
               if (!form.checkValidity()) {
               form.classList.add("was-validated");
                return;
                    }

                 // عرض النافذة المنبثقة
                 const contactModal = new bootstrap.Modal(document.getElementById("contactModal"));
               contactModal.show();

                 // إعادة تعيين الحقول بعد الإرسال
                 form.reset();
                   form.classList.remove("was-validated");
               });
               });



              

