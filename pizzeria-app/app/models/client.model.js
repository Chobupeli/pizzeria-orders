module.exports = (sequelize, Sequelize) => {
  const Client = sequelize.define("client", {
    fullName: {
      type: Sequelize.STRING,
      allowNull: false
    },
    phone: {
      type: Sequelize.STRING,
      allowNull: false
    },
    address: {
      type: Sequelize.STRING
    }
  });

  return Client;
};