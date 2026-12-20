module.exports = (app) => {
  const couriers = require("../controllers/courier.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * tags:
   *   name: Couriers
   *   description: Управление курьерами доставки
   * components:
   *   schemas:
   *     Courier:
   *       type: object
   *       required:
   *         - fullName
   *         - phone
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         fullName:
   *           type: string
   *           example: Алексей Смирнов
   *         phone:
   *           type: string
   *           example: "+79781112233"
   *         vehicleType:
   *           type: string
   *           example: Велосипед
   */

  /**
   * @swagger
   * /api/couriers:
   *   post:
   *     summary: Добавить нового курьера
   *     tags: [Couriers]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Courier'
   *     responses:
   *       200:
   *         description: Курьер успешно создан
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Courier'
   *       400:
   *         description: Не указаны обязательные поля fullName или phone
   */
  router.post("/", couriers.create);

  /**
   * @swagger
   * /api/couriers:
   *   get:
   *     summary: Получить список всех курьеров
   *     tags: [Couriers]
   *     parameters:
   *       - in: query
   *         name: fullName
   *         required: false
   *         schema:
   *           type: string
   *         description: Фильтр по части имени курьера
   *     responses:
   *       200:
   *         description: Список курьеров
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Courier'
   */
  router.get("/", couriers.findAll);

  /**
   * @swagger
   * /api/couriers/by-vehicle/{vehicleType}:
   *   get:
   *     summary: Получить курьеров по типу транспорта (raw query)
   *     tags: [Couriers]
   *     parameters:
   *       - in: path
   *         name: vehicleType
   *         required: true
   *         schema:
   *           type: string
   *         description: Тип транспорта (например, Велосипед)
   *     responses:
   *       200:
   *         description: Список курьеров с указанным транспортом
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Courier'
   */
  router.get("/by-vehicle/:vehicleType", couriers.findByVehicleRaw);

  /**
   * @swagger
   * /api/couriers/{id}:
   *   get:
   *     summary: Получить курьера по ID
   *     tags: [Couriers]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID курьера
   *     responses:
   *       200:
   *         description: Данные курьера
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Courier'
   *       404:
   *         description: Курьер не найден
   */
  router.get("/:id", couriers.findOne);

  /**
   * @swagger
   * /api/couriers/{id}:
   *   put:
   *     summary: Обновить данные курьера по ID
   *     tags: [Couriers]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID курьера
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Courier'
   *     responses:
   *       200:
   *         description: Данные курьера обновлены
   */
  router.put("/:id", couriers.update);

  /**
   * @swagger
   * /api/couriers/{id}:
   *   delete:
   *     summary: Удалить курьера по ID
   *     tags: [Couriers]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID курьера
   *     responses:
   *       200:
   *         description: Курьер удален
   */
  router.delete("/:id", couriers.delete);

  /**
   * @swagger
   * /api/couriers:
   *   delete:
   *     summary: Удалить всех курьеров
   *     tags: [Couriers]
   *     responses:
   *       200:
   *         description: Все курьеры удалены
   */
  router.delete("/", couriers.deleteAll);

  app.use("/api/couriers", router);
};
