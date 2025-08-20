window.SMDB = {
  // Ensure user doc exists
  async ensureUserDoc(uid, data) {
    await db.collection("users").doc(uid).set(data, { merge: true });
  },

  // Categories
  async addCategory(name) {
    return db.collection("categories").add({ name });
  },
  async getCategories() {
    return db.collection("categories").get();
  },
  async deleteCategory(id) {
    return db.collection("categories").doc(id).delete();
  },

  // Floors
  async addFloor(name, number) {
    return db.collection("floors").add({ name, number });
  },
  async getFloors() {
    return db.collection("floors").orderBy("number").get();
  },
  async deleteFloor(id) {
    return db.collection("floors").doc(id).delete();
  },

  // Shops
  async addShop(shop) {
    return db.collection("shops").add(shop);
  },
  async getShops() {
    return db.collection("shops").get();
  },
  async deleteShop(id) {
    return db.collection("shops").doc(id).delete();
  },

  // Offers
  async addOffer(offer) {
    return db.collection("offers").add(offer);
  },
  async getOffers() {
    return db.collection("offers").get();
  },
  async deleteOffer(id) {
    return db.collection("offers").doc(id).delete();
  },

  // Products (for compare)
  async addProduct(product) {
    return db.collection("products").add(product);
  },
  async getProducts(shopId) {
    return db.collection("products").where("shopId", "==", shopId).get();
  }
};
