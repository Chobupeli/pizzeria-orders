module.exports = (sequelize, Sequelize) => {
  const MenuCategory = sequelize.define("menucategory", {
    name: {
      type: Sequelize.STRING,
      allowNull: false
    },
    description: {
      type: Sequelize.STRING
    },
    parentCategoryId: {
      type: Sequelize.INTEGER
    }
  });

  MenuCategory.belongsTo(MenuCategory, { foreignKey: "parentCategoryId" });
  return MenuCategory;
};