// --- Categories ---
const catName = document.getElementById("catName");
const catList = document.getElementById("catList");
document.getElementById("catAdd").onclick = async () => {
  if (!catName.value.trim()) return;
  await SMDB.addCategory(catName.value.trim());
  catName.value = "";
  loadCategories();
};
async function loadCategories() {
  catList.innerHTML = "";
  const snap = await SMDB.getCategories();
  snap.forEach(doc => {
    const li = document.createElement("li");
    li.className = "list-item";
    li.innerHTML = `${doc.data().name}
      <button class="btn-sm danger" onclick="SMDB.deleteCategory('${doc.id}').then(loadCategories)">Delete</button>`;
    catList.appendChild(li);
  });
}
loadCategories();

// --- Floors ---
const floorName = document.getElementById("floorName");
const floorNumber = document.getElementById("floorNumber");
const floorList = document.getElementById("floorList");
document.getElementById("floorAdd").onclick = async () => {
  if (!floorName.value.trim()) return;
  await SMDB.addFloor(floorName.value.trim(), parseInt(floorNumber.value));
  floorName.value = floorNumber.value = "";
  loadFloors();
};
async function loadFloors() {
  floorList.innerHTML = "";
  const snap = await SMDB.getFloors();
  snap.forEach(doc => {
    const d = doc.data();
    const li = document.createElement("li");
    li.className = "list-item";
    li.innerHTML = `${d.name} (No: ${d.number})
      <button class="btn-sm danger" onclick="SMDB.deleteFloor('${doc.id}').then(loadFloors)">Delete</button>`;
    floorList.appendChild(li);
  });
}
loadFloors();

// --- Shops ---
const shopList = document.getElementById("shopListAdmin");
async function loadShops() {
  shopList.innerHTML = "";
  const snap = await SMDB.getShops();
  snap.forEach(doc => {
    const s = doc.data();
    const li = document.createElement("li");
    li.className = "list-item";
    li.innerHTML = `${s.name} (${s.category} - Floor ${s.floor})
      <button class="btn-sm danger" onclick="SMDB.deleteShop('${doc.id}').then(loadShops)">Delete</button>`;
    shopList.appendChild(li);
  });
}
document.getElementById("shopAdd").onclick = async () => {
  const shop = {
    name: document.getElementById("shopName").value,
    category: document.getElementById("shopCategory").value,
    floor: document.getElementById("shopFloor").value,
    location: document.getElementById("shopLocation").value,
    logo: document.getElementById("shopLogo").value
  };
  await SMDB.addShop(shop);
  loadShops();
};
loadShops();

// --- Offers ---
const offerList = document.getElementById("offerListAdmin");
async function loadOffers() {
  offerList.innerHTML = "";
  const snap = await SMDB.getOffers();
  snap.forEach(doc => {
    const o = doc.data();
    const li = document.createElement("li");
    li.className = "list-item";
    li.innerHTML = `${o.title} - ${o.discount}% (Shop: ${o.shopId})
      <button class="btn-sm danger" onclick="SMDB.deleteOffer('${doc.id}').then(loadOffers)">Delete</button>`;
    offerList.appendChild(li);
  });
}
document.getElementById("offerAdd").onclick = async () => {
  const offer = {
    shopId: document.getElementById("offerShop").value,
    title: document.getElementById("offerTitle").value,
    discount: parseInt(document.getElementById("offerDiscount").value),
    start: document.getElementById("offerStart").value,
    end: document.getElementById("offerEnd").value
  };
  await SMDB.addOffer(offer);
  loadOffers();
};
loadOffers();
