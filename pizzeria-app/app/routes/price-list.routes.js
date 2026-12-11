module.exports = (app) => {
  const priceLists = require("../controllers/price-list.controller.js");
  const router = require("express").Router();

  router.post("/", priceLists.create);
  router.get("/", priceLists.findAll);
  router.get("/max-price/:maxPrice", priceLists.findUpToPriceRaw);
  router.get("/:id", priceLists.findOne);
  router.put("/:id", priceLists.update);
  router.delete("/:id", priceLists.delete);
  router.delete("/", priceLists.deleteAll);

  app.use("/api/price-lists", router);
};
