module.exports = (app) => {
  const menuCategories = require("../controllers/menu-category.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * tags:
   *   name: MenuCategories
   *   description: Управление категориями меню
   * components:
   *   schemas:
   *     MenuCategory:
   *       type: object
   *       required:
   *         - name
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         name:
   *           type: string
   *           example: Пиццы
   *         description:
   *           type: string
   *           example: Классическая и фирменная пицца
   *         parentCategoryId:
   *           type: integer
   *           nullable: true
   *           example: null
   */

  /**
   * @swagger
   * /api/menu-categories:
   *   post:
   *     summary: Создать новую категорию меню
   *     tags: [MenuCategories]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/MenuCategory'
   *     responses:
   *       200:
   *         description: Категория меню создана
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/MenuCategory'
   *       400:
   *         description: Не указано обязательное поле name
   */
  router.post("/", menuCategories.create);

  /**
   * @swagger
   * /api/menu-categories:
   *   get:
   *     summary: Получить список всех категорий меню
   *     tags: [MenuCategories]
   *     parameters:
   *       - in: query
   *         name: name
   *         required: false
   *         schema:
   *           type: string
   *         description: Фильтр по части названия категории
   *     responses:
   *       200:
   *         description: Список категорий меню
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/MenuCategory'
   */
  router.get("/", menuCategories.findAll);

  /**
   * @swagger
   * /api/menu-categories/search:
   *   get:
   *     summary: Поиск категорий по части названия (raw query)
   *     tags: [MenuCategories]
   *     parameters:
   *       - in: query
   *         name: q
   *         required: false
   *         schema:
   *           type: string
   *         description: Подстрока для поиска по названию категории
   *     responses:
   *       200:
   *         description: Найденные категории меню
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/MenuCategory'
   */
  router.get("/search", menuCategories.searchByNameRaw);

  /**
   * @swagger
   * /api/menu-categories/{id}:
   *   get:
   *     summary: Получить категорию меню по ID
   *     tags: [MenuCategories]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID категории меню
   *     responses:
   *       200:
   *         description: Данные категории меню
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/MenuCategory'
   *       404:
   *         description: Категория не найдена
   */
  router.get("/:id", menuCategories.findOne);

  /**
   * @swagger
   * /api/menu-categories/{id}:
   *   put:
   *     summary: Обновить категорию меню по ID
   *     tags: [MenuCategories]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID категории меню
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/MenuCategory'
   *     responses:
   *       200:
   *         description: Категория обновлена
   */
  router.put("/:id", menuCategories.update);

  /**
   * @swagger
   * /api/menu-categories/{id}:
   *   delete:
   *     summary: Удалить категорию меню по ID
   *     tags: [MenuCategories]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID категории меню
   *     responses:
   *       200:
   *         description: Категория удалена
   */
  router.delete("/:id", menuCategories.delete);

  /**
   * @swagger
   * /api/menu-categories:
   *   delete:
   *     summary: Удалить все категории меню
   *     tags: [MenuCategories]
   *     responses:
   *       200:
   *         description: Все категории удалены
   */
  router.delete("/", menuCategories.deleteAll);

  app.use("/api/menu-categories", router);
};
