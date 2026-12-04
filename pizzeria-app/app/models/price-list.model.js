module.exports = (sequelize, Sequelize) => {
  const PriceList = sequelize.define("pricelist", {
    title: {
      type: Sequelize.STRING,
      allowNull: false
    },
    price: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false
    },
    validFrom: {
      type: Sequelize.DATEONLY
    }
  });

  return PriceList;
};