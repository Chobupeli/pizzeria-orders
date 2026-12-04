const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.menuCategories = require("./menu-category.model.js")(sequelize, Sequelize);
db.menuItems = require("./menu-item.model.js")(sequelize, Sequelize);
db.priceLists = require("./price-list.model.js")(sequelize, Sequelize);
db.clients = require("./client.model.js")(sequelize, Sequelize);
db.couriers = require("./courier.model.js")(sequelize, Sequelize);
db.orders = require("./order.model.js")(sequelize, Sequelize);

db.menuCategories.hasMany(db.menuItems, { foreignKey: "categoryId" });
db.menuItems.belongsTo(db.menuCategories, { foreignKey: "categoryId" });

db.menuItems.hasMany(db.priceLists, { foreignKey: "menuItemId" });
db.priceLists.belongsTo(db.menuItems, { foreignKey: "menuItemId" });

db.clients.hasMany(db.orders, { foreignKey: "clientId" });
db.orders.belongsTo(db.clients, { foreignKey: "clientId" });

db.couriers.hasMany(db.orders, { foreignKey: "courierId" });
db.orders.belongsTo(db.couriers, { foreignKey: "courierId" });

module.exports = db;