module.exports = (sequelize, Sequelize) => {
  const Courier = sequelize.define("courier", {
    fullName: {
      type: Sequelize.STRING,
      allowNull: false
    },
    phone: {
      type: Sequelize.STRING,
      allowNull: false
    },
    vehicleType: {
      type: Sequelize.STRING
    }
  });

  return Courier;
};