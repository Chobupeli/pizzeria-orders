module.exports = (app) => {
  const menuCategories = require("../controllers/menu-category.controller.js");
  const router = require("express").Router();
  const { QueryTypes } = require("sequelize");

  router.post("/", menuCategories.create);
  router.get("/", menuCategories.findAll);
  router.get("/search", menuCategories.searchByNameRaw);
  router.get("/:id", menuCategories.findOne);
  router.put("/:id", menuCategories.update);
  router.delete("/:id", menuCategories.delete);
  router.delete("/", menuCategories.deleteAll);

  app.use("/api/menu-categories", router);
};
