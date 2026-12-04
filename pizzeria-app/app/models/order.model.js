module.exports = (sequelize, Sequelize) => {
  const Order = sequelize.define("order", {
    orderNumber: {
      type: Sequelize.STRING,
      allowNull: false
    },
    status: {
      type: Sequelize.STRING,
      defaultValue: "new"
    },
    totalAmount: {
      type: Sequelize.DECIMAL(10, 2),
      defaultValue: 0
    },
    clientId: {
      type: Sequelize.INTEGER
    },
    courierId: {
      type: Sequelize.INTEGER
    }
  });

  return Order;
};