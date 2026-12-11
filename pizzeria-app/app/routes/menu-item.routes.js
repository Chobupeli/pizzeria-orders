module.exports = (app) => {
  const menuItems = require("../controllers/menu-item.controller.js");
  const router = require("express").Router();

  router.post("/", menuItems.create);
  router.get("/", menuItems.findAll);
  router.get("/by-category/:categoryId", menuItems.findByCategoryRaw);
  router.get("/:id", menuItems.findOne);
  router.put("/:id", menuItems.update);
  router.delete("/:id", menuItems.delete);
  router.delete("/", menuItems.deleteAll);
  router.get("/:id/categoryname", menuItems.getCategoryName);
  router.get("/:id/category", menuItems.getCategory);

  app.use("/api/menu-items", router);
};
