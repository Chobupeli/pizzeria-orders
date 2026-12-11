module.exports = (db) => {
  // menuCategories <-> menuItems
  db.menuCategories.hasMany(db.menuItems, { foreignKey: "categoryId" });
  db.menuItems.belongsTo(db.menuCategories, { foreignKey: "categoryId" });

  // menuItems <-> priceLists
  db.menuItems.hasMany(db.priceLists, { foreignKey: "menuItemId" });
  db.priceLists.belongsTo(db.menuItems, { foreignKey: "menuItemId" });

  // clients <-> orders
  db.clients.hasMany(db.orders, { foreignKey: "clientId" });
  db.orders.belongsTo(db.clients, { foreignKey: "clientId" });

  // couriers <-> orders
  db.couriers.hasMany(db.orders, { foreignKey: "courierId" });
  db.orders.belongsTo(db.couriers, { foreignKey: "courierId" });
};