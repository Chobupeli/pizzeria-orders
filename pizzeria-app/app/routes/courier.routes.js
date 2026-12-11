module.exports = (app) => {
  const couriers = require("../controllers/courier.controller.js");
  const router = require("express").Router();

  router.post("/", couriers.create);
  router.get("/", couriers.findAll);
  router.get("/by-vehicle/:vehicleType", couriers.findByVehicleRaw);
  router.get("/:id", couriers.findOne);
  router.put("/:id", couriers.update);
  router.delete("/:id", couriers.delete);
  router.delete("/", couriers.deleteAll);

  app.use("/api/couriers", router);
};
