module.exports = (sequelize, Sequelize) => {
  const MenuItem = sequelize.define("menuitem", {
    name: {
      type: Sequelize.STRING,
      allowNull: false
    },
    article: {
      type: Sequelize.STRING
    },
    description: {
      type: Sequelize.STRING
    },
    categoryId: {
      type: Sequelize.INTEGER
    }
  });

  return MenuItem;
};