const shopPicker = document.getElementById("shopPicker");
const prodA = document.getElementById("prodA");
const prodB = document.getElementById("prodB");
const prodC = document.getElementById("prodC");
const compareTable = document.getElementById("compareTable");

async function loadShopsForCompare() {
  const snap = await SMDB.getShops();
  shopPicker.innerHTML = '<option value="">Select Shop</option>';
  snap.forEach(doc => {
    shopPicker.innerHTML += `<option value="${doc.id}">${doc.data().name}</option>`;
  });
}
async function loadProducts(shopId) {
  const snap = await SMDB.getProducts(shopId);
  let options = '<option value="">Select Product</option>';
  snap.forEach(doc => {
    const p = doc.data();
    options += `<option value="${doc.id}">${p.name}</option>`;
  });
  prodA.innerHTML = prodB.innerHTML = prodC.innerHTML = options;
}
shopPicker.onchange = () => {
  if (shopPicker.value) loadProducts(shopPicker.value);
};
async function renderCompare() {
  const ids = [prodA.value, prodB.value, prodC.value].filter(Boolean);
  if (!ids.length) return;
  const snap = await db.collection("products").where(firebase.firestore.FieldPath.documentId(), "in", ids).get();
  const prods = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  let html = `<table class="table-auto border w-full"><thead><tr><th>Feature</th>`;
  prods.forEach(p => html += `<th>${p.name}</th>`); html += `</tr></thead><tbody>`;
  const features = ["price", "description"];
  features.forEach(f => {
    html += `<tr><td class="font-semibold">${f}</td>`;
    prods.forEach(p => html += `<td>${p[f] || "-"}</td>`);
    html += "</tr>";
  });
  html += "</tbody></table>";
  compareTable.innerHTML = html;
}
prodA.onchange = prodB.onchange = prodC.onchange = renderCompare;
loadShopsForCompare();
