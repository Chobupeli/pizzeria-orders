module.exports = (app) => {
  const menuItems = require("../controllers/menu-item.controller.js");
  const router = require("express").Router();

  router.post("/", menuItems.create);
  router.get("/", menuItems.findAll);
  router.get("/:id", menuItems.findOne);
  router.put("/:id", menuItems.update);
  router.delete("/:id", menuItems.delete);
  router.delete("/", menuItems.deleteAll);

  app.use("/api/menu-items", router);
};
