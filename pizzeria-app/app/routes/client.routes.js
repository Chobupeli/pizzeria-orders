module.exports = (app) => {
  const clients = require("../controllers/client.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * tags:
   *   name: Clients
   *   description: Управление клиентами пиццерии
   * components:
   *   schemas:
   *     Client:
   *       type: object
   *       required:
   *         - fullName
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         fullName:
   *           type: string
   *           example: Иван Петров
   *         phone:
   *           type: string
   *           example: "+79780001122"
   *         address:
   *           type: string
   *           example: ул. Ленина, 10
   */

  /**
   * @swagger
   * /api/clients:
   *   post:
   *     summary: Создать нового клиента
   *     tags: [Clients]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Client'
   *     responses:
   *       200:
   *         description: Клиент успешно создан
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Client'
   *       400:
   *         description: Не указано обязательное поле fullName
   */
  router.post("/", clients.create);

  /**
   * @swagger
   * /api/clients:
   *   get:
   *     summary: Получить список всех клиентов
   *     tags: [Clients]
   *     parameters:
   *       - in: query
   *         name: fullName
   *         required: false
   *         schema:
   *           type: string
   *         description: Фильтр по части имени клиента
   *     responses:
   *       200:
   *         description: Список клиентов
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Client'
   */
  router.get("/", clients.findAll);

  /**
   * @swagger
   * /api/clients/{id}:
   *   get:
   *     summary: Получить клиента по ID
   *     tags: [Clients]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID клиента
   *     responses:
   *       200:
   *         description: Данные клиента
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Client'
   *       404:
   *         description: Клиент не найден
   */
  router.get("/:id", clients.findOne);

  /**
   * @swagger
   * /api/clients/{id}:
   *   put:
   *     summary: Обновить данные клиента по ID
   *     tags: [Clients]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID клиента
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Client'
   *     responses:
   *       200:
   *         description: Данные клиента обновлены
   */
  router.put("/:id", clients.update);

  /**
   * @swagger
   * /api/clients/{id}:
   *   delete:
   *     summary: Удалить клиента по ID
   *     tags: [Clients]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID клиента
   *     responses:
   *       200:
   *         description: Клиент удален
   */
  router.delete("/:id", clients.delete);

  /**
   * @swagger
   * /api/clients:
   *   delete:
   *     summary: Удалить всех клиентов
   *     tags: [Clients]
   *     responses:
   *       200:
   *         description: Все клиенты удалены
   */
  router.delete("/", clients.deleteAll);

  app.use("/api/clients", router);
};
