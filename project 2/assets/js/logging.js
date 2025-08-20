window.SMLog = {
  async add(action, details = {}) {
    const user = auth.currentUser;
    return db.collection("logs").add({
      action,
      details,
      uid: user ? user.uid : null,
      email: user ? user.email : null,
      ts: firebase.firestore.FieldValue.serverTimestamp()
    });
  }
};
