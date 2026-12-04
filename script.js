// رقم واتساب بصيغة دولية: كود مصر 20 ثم الرقم بدون الصفر الأول.
// لتغيير الرقم لاحقاً، غيّر القيمة التالية فقط.
const WHATSAPP_NUMBER = "201029970748";
const STORE_NAME = "جني وأروي";

document.title = `${STORE_NAME} | معرض الهدايا والإكسسوارات`;
document.getElementById("storeName").textContent = STORE_NAME;
document.getElementById("footerName").textContent = STORE_NAME;
document.getElementById("year").textContent = new Date().getFullYear();

function whatsappUrl(message = "أهلاً، عايز أستفسر عن المنتجات.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
["headerWhatsApp", "bottomWhatsApp", "floatingWhatsApp"].forEach(id => {
  document.getElementById(id).href = whatsappUrl();
});

const grid = document.getElementById("productsGrid");
const count = document.getElementById("productCount");
let selectedProduct = null;

// نموذج الطلب يظهر عند الضغط على زر كل منتج.
const modal = document.createElement("div");
modal.className = "order-modal-backdrop";
modal.id = "orderModal";
modal.innerHTML = `
  <section class="order-modal" role="dialog" aria-modal="true" aria-labelledby="orderTitle">
    <h2 id="orderTitle">اطلب المنتج عبر واتساب</h2>
    <p class="modal-subtitle">اكتب بياناتك والتفاصيل المطلوبة، وهيوصلك طلب جاهز على واتساب.</p>
    <div class="selected-product" id="selectedProductName"></div>
    <form id="orderForm">
      <label for="customerName">اسمك</label>
      <input id="customerName" name="customerName" autocomplete="name" placeholder="اكتب اسمك" required>
      <label for="customerPhone">رقم موبايل للتواصل</label>
      <input id="customerPhone" name="customerPhone" type="tel" autocomplete="tel" placeholder="01xxxxxxxxx">
      <label for="personalization">اسم أو تاريخ يُكتب على المنتج (اختياري)</label>
      <input id="personalization" name="personalization" placeholder="مثلاً: اسم أو تاريخ">
      <label for="neededDate">موعد الاستلام المطلوب (اختياري)</label>
      <input id="neededDate" name="neededDate" type="date">
      <label for="orderDetails">تفاصيل إضافية (اختياري)</label>
      <textarea id="orderDetails" name="orderDetails" placeholder="اكتب اللون أو المقاس أو أي تفاصيل تحب تضيفها..."></textarea>
      <div class="modal-actions">
        <button class="send-order" type="submit">إرسال الطلب على واتساب</button>
        <button class="cancel-order" type="button" id="cancelOrder">إلغاء</button>
      </div>
    </form>
  </section>`;
document.body.appendChild(modal);

function openOrder(product) {
  selectedProduct = product;
  document.getElementById("selectedProductName").textContent = `المنتج المختار: ${product.name}`;
  document.getElementById("orderForm").reset();
  modal.classList.add("show");
  document.getElementById("customerName").focus();
}
function closeOrder() { modal.classList.remove("show"); }
document.getElementById("cancelOrder").addEventListener("click", closeOrder);
modal.addEventListener("click", event => { if (event.target === modal) closeOrder(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeOrder(); });
document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!selectedProduct) return;
  const value = id => document.getElementById(id).value.trim();
  const lines = [
    `طلب جديد من معرض ${STORE_NAME} 🌸`,
    "",
    `المنتج: ${selectedProduct.name}`,
    `اسم العميل: ${value("customerName")}`,
    `رقم الموبايل: ${value("customerPhone") || "لم يُكتب"}`,
    `الاسم/التاريخ المطلوب على المنتج: ${value("personalization") || "لا يوجد"}`,
    `موعد الاستلام المطلوب: ${value("neededDate") || "لم يُحدد"}`,
    `تفاصيل إضافية: ${value("orderDetails") || "لا توجد"}`,
    "",
    "من فضلكم ابعتولي السعر وتأكيد التفاصيل."
  ];
  window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener");
  closeOrder();
});

function renderProducts(query = "") {
  const filtered = products.filter(p => (p.name + " " + p.description).toLowerCase().includes(query.trim().toLowerCase()));
  count.textContent = filtered.length;
  if (!filtered.length) {
    grid.innerHTML = '<div class="empty">مفيش منتجات مطابقة للبحث ده.</div>';
    return;
  }
  grid.innerHTML = filtered.map((p, index) => `
    <article class="product-card">
      <img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="product-info">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="product-bottom">
          <span class="price">السعر عند التواصل</span>
          <button class="order-link" type="button" data-product-index="${products.indexOf(p)}">اطلب عبر واتساب ↗</button>
        </div>
      </div>
    </article>`).join("");
  grid.querySelectorAll("[data-product-index]").forEach(button => {
    button.addEventListener("click", () => openOrder(products[Number(button.dataset.productIndex)]));
  });
}
document.getElementById("searchInput").addEventListener("input", event => renderProducts(event.target.value));
renderProducts();
