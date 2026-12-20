module.exports = (app) => {
  const orders = require("../controllers/order.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * tags:
   *   name: Orders
   *   description: Управление заказами пиццерии
   * components:
   *   schemas:
   *     Order:
   *       type: object
   *       required:
   *         - orderNumber
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         orderNumber:
   *           type: string
   *           example: ORD-101
   *         status:
   *           type: string
   *           example: new
   *         totalAmount:
   *           type: number
   *           example: 1250.00
   *         clientId:
   *           type: integer
   *           example: 1
   *         courierId:
   *           type: integer
   *           nullable: true
   *           example: 1
   */

  /**
   * @swagger
   * /api/orders:
   *   post:
   *     summary: Создать новый заказ
   *     tags: [Orders]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Order'
   *     responses:
   *       200:
   *         description: Заказ успешно создан
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Order'
   *       400:
   *         description: Не указано обязательное поле orderNumber
   */
  router.post("/", orders.create);

  /**
   * @swagger
   * /api/orders:
   *   get:
   *     summary: Получить список всех заказов
   *     tags: [Orders]
   *     parameters:
   *       - in: query
   *         name: orderNumber
   *         required: false
   *         schema:
   *           type: string
   *         description: Фильтр по части номера заказа
   *     responses:
   *       200:
   *         description: Список заказов
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Order'
   */
  router.get("/", orders.findAll);

  /**
   * @swagger
   * /api/orders/by-client/{clientId}:
   *   get:
   *     summary: Получить все заказы клиента по его ID (raw query)
   *     tags: [Orders]
   *     parameters:
   *       - in: path
   *         name: clientId
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID клиента
   *     responses:
   *       200:
   *         description: Список заказов клиента
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Order'
   */
  router.get("/by-client/:clientId", orders.findByClientRaw);

  /**
   * @swagger
   * /api/orders/filter:
   *   get:
   *     summary: Отфильтровать заказы по статусу и минимальной сумме (raw query)
   *     tags: [Orders]
   *     parameters:
   *       - in: query
   *         name: status
   *         required: false
   *         schema:
   *           type: string
   *           default: new
   *         description: Статус заказа
   *       - in: query
   *         name: minAmount
   *         required: false
   *         schema:
   *           type: number
   *           default: 0
   *         description: Минимальная сумма заказа
   *     responses:
   *       200:
   *         description: Отфильтрованный список заказов
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Order'
   */
  router.get("/filter", orders.findByStatusAndAmountRaw);

  /**
   * @swagger
   * /api/orders/{id}:
   *   get:
   *     summary: Получить заказ по ID
   *     tags: [Orders]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID заказа
   *     responses:
   *       200:
   *         description: Данные заказа
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Order'
   *       404:
   *         description: Заказ не найден
   */
  router.get("/:id", orders.findOne);

  /**
   * @swagger
   * /api/orders/{id}:
   *   put:
   *     summary: Обновить заказ по ID
   *     tags: [Orders]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID заказа
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Order'
   *     responses:
   *       200:
   *         description: Заказ обновлен
   */
  router.put("/:id", orders.update);

  /**
   * @swagger
   * /api/orders/{id}:
   *   delete:
   *     summary: Удалить заказ по ID
   *     tags: [Orders]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID заказа
   *     responses:
   *       200:
   *         description: Заказ удален
   */
  router.delete("/:id", orders.delete);

  /**
   * @swagger
   * /api/orders:
   *   delete:
   *     summary: Удалить все заказы
   *     tags: [Orders]
   *     responses:
   *       200:
   *         description: Все заказы удалены
   */
  router.delete("/", orders.deleteAll);

  app.use("/api/orders", router);
};
