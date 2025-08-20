const shopListDiv = document.getElementById("shopList");
const offerListDiv = document.getElementById("offerList");

async function renderShops() {
  shopListDiv.innerHTML = "";
  const snap = await SMDB.getShops();
  snap.forEach(doc => {
    const s = doc.data();
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${s.logo || 'https://via.placeholder.com/150'}" class="h-32 w-full object-cover mb-3"/>
      <h3 class="font-semibold">${s.name}</h3>
      <p>${s.category} - Floor ${s.floor}</p>
      <p class="text-sm text-gray-500">${s.location}</p>
    `;
    shopListDiv.appendChild(card);
  });
}
async function renderOffers() {
  offerListDiv.innerHTML = "";
  const snap = await SMDB.getOffers();
  snap.forEach(doc => {
    const o = doc.data();
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3 class="font-semibold">${o.title}</h3>
      <p>${o.discount}% OFF</p>
      <p class="text-sm text-gray-500">Shop: ${o.shopId}</p>
    `;
    offerListDiv.appendChild(card);
  });
}
renderShops();
renderOffers();
