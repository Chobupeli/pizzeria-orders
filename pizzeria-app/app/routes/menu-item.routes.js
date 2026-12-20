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

module.exports = (app) => {
  const menuItems = require("../controllers/menu-item.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * tags:
   *   name: MenuItems
   *   description: Управление позициями меню
   * components:
   *   schemas:
   *     MenuItem:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         name:
   *           type: string
   *           example: Маргарита
   *         article:
   *           type: string
   *           example: PZ-01
   *         description:
   *           type: string
   *           example: Томаты, моцарелла, базилик
   *         categoryId:
   *           type: integer
   *           example: 1
   */

  /**
   * @swagger
   * /api/menu-items:
   *   post:
   *     summary: Создать новую позицию меню
   *     tags: [MenuItems]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/MenuItem'
   *     responses:
   *       200:
   *         description: Позиция меню создана
   */
  router.post("/", menuItems.create);

  /**
   * @swagger
   * /api/menu-items:
   *   get:
   *     summary: Получить список всех позиций меню
   *     tags: [MenuItems]
   *     responses:
   *       200:
   *         description: Список позиций меню
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/MenuItem'
   */
  router.get("/", menuItems.findAll);

  /**
   * @swagger
   * /api/menu-items/paged:
   *   get:
   *     summary: Получить постраничный список позиций меню
   *     tags: [MenuItems]
   *     parameters:
   *       - in: query
   *         name: page
   *         required: false
   *         schema:
   *           type: integer
   *           default: 1
   *         description: Номер страницы
   *       - in: query
   *         name: size
   *         required: false
   *         schema:
   *           type: integer
   *           default: 10
   *         description: Размер страницы
   *     responses:
   *       200:
   *         description: Страница позиций меню
   */
  router.get("/paged", menuItems.findAllPaged);

  /**
   * @swagger
   * /api/menu-items/by-category/{categoryId}:
   *   get:
   *     summary: Получить позиции меню по ID категории (raw query)
   *     tags: [MenuItems]
   *     parameters:
   *       - in: path
   *         name: categoryId
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID категории меню
   *     responses:
   *       200:
   *         description: Список позиций категории
   */
  router.get("/by-category/:categoryId", menuItems.findByCategoryRaw);

  /**
   * @swagger
   * /api/menu-items/{id}/categoryname:
   *   get:
   *     summary: Получить название категории позиции меню
   *     tags: [MenuItems]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Название категории
   */
  router.get("/:id/categoryname", menuItems.getCategoryName);

  /**
   * @swagger
   * /api/menu-items/{id}/category:
   *   get:
   *     summary: Получить полную запись категории позиции меню
   *     tags: [MenuItems]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Объект категории меню
   */
  router.get("/:id/category", menuItems.getCategory);

  /**
   * @swagger
   * /api/menu-items/{id}:
   *   get:
   *     summary: Получить позицию меню по ID
   *     tags: [MenuItems]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID позиции меню
   *     responses:
   *       200:
   *         description: Позиция меню
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/MenuItem'
   */
  router.get("/:id", menuItems.findOne);

  /**
   * @swagger
   * /api/menu-items/{id}:
   *   put:
   *     summary: Обновить позицию меню по ID
   *     tags: [MenuItems]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/MenuItem'
   *     responses:
   *       200:
   *         description: Позиция обновлена
   */
  router.put("/:id", menuItems.update);

  /**
   * @swagger
   * /api/menu-items/{id}:
   *   delete:
   *     summary: Удалить позицию меню по ID
   *     tags: [MenuItems]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Позиция удалена
   */
  router.delete("/:id", menuItems.delete);

  /**
   * @swagger
   * /api/menu-items:
   *   delete:
   *     summary: Удалить все позиции меню
   *     tags: [MenuItems]
   *     responses:
   *       200:
   *         description: Все позиции удалены
   */
  router.delete("/", menuItems.deleteAll);

  app.use("/api/menu-items", router);
};
