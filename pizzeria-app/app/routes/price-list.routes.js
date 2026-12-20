module.exports = (app) => {
  const priceLists = require("../controllers/price-list.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * tags:
   *   name: PriceLists
   *   description: Управление прайс-листами пиццерии
   * components:
   *   schemas:
   *     PriceList:
   *       type: object
   *       required:
   *         - title
   *         - price
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         title:
   *           type: string
   *           example: Маргарита классическая
   *         price:
   *           type: number
   *           example: 590.00
   *         validFrom:
   *           type: string
   *           format: date
   *           example: "2026-12-01"
   *         menuItemId:
   *           type: integer
   *           nullable: true
   *           example: 1
   */

  /**
   * @swagger
   * /api/price-lists:
   *   post:
   *     summary: Добавить новую позицию прайс-листа
   *     tags: [PriceLists]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/PriceList'
   *     responses:
   *       200:
   *         description: Позиция прайс-листа создана
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/PriceList'
   *       400:
   *         description: Не указаны обязательные поля title или price
   */
  router.post("/", priceLists.create);

  /**
   * @swagger
   * /api/price-lists:
   *   get:
   *     summary: Получить список всех позиций прайс-листа
   *     tags: [PriceLists]
   *     parameters:
   *       - in: query
   *         name: title
   *         required: false
   *         schema:
   *           type: string
   *         description: Фильтр по части названия позиции
   *     responses:
   *       200:
   *         description: Список позиций прайс-листа
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/PriceList'
   */
  router.get("/", priceLists.findAll);

  /**
   * @swagger
   * /api/price-lists/max-price/{maxPrice}:
   *   get:
   *     summary: Получить позиции прайс-листа не дороже заданной цены (raw query)
   *     tags: [PriceLists]
   *     parameters:
   *       - in: path
   *         name: maxPrice
   *         required: true
   *         schema:
   *           type: number
   *         description: Максимальная цена
   *     responses:
   *       200:
   *         description: Позиции прайс-листа с ценой не выше maxPrice
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/PriceList'
   */
  router.get("/max-price/:maxPrice", priceLists.findUpToPriceRaw);

  /**
   * @swagger
   * /api/price-lists/{id}:
   *   get:
   *     summary: Получить позицию прайс-листа по ID
   *     tags: [PriceLists]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID позиции прайс-листа
   *     responses:
   *       200:
   *         description: Данные позиции прайс-листа
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/PriceList'
   *       404:
   *         description: Позиция не найдена
   */
  router.get("/:id", priceLists.findOne);

  /**
   * @swagger
   * /api/price-lists/{id}:
   *   put:
   *     summary: Обновить позицию прайс-листа по ID
   *     tags: [PriceLists]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID позиции прайс-листа
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/PriceList'
   *     responses:
   *       200:
   *         description: Позиция прайс-листа обновлена
   */
  router.put("/:id", priceLists.update);

  /**
   * @swagger
   * /api/price-lists/{id}:
   *   delete:
   *     summary: Удалить позицию прайс-листа по ID
   *     tags: [PriceLists]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID позиции прайс-листа
   *     responses:
   *       200:
   *         description: Позиция прайс-листа удалена
   */
  router.delete("/:id", priceLists.delete);

  /**
   * @swagger
   * /api/price-lists:
   *   delete:
   *     summary: Удалить все позиции прайс-листа
   *     tags: [PriceLists]
   *     responses:
   *       200:
   *         description: Все позиции прайс-листа удалены
   */
  router.delete("/", priceLists.deleteAll);

  app.use("/api/price-lists", router);
};
