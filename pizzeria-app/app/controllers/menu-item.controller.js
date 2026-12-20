const db = require("../models");
const MenuItem = db.menuItems;
const Op = db.Sequelize.Op;
const { QueryTypes } = require("sequelize");
const MenuCategory = db.menuCategories;

exports.create = (req, res) => {
  if (!req.body.name) {
    res.status(400).send({
      message: "name can not be empty!"
    });
    return;
  }

  const menuItem = {
    name: req.body.name,
    article: req.body.article,
    description: req.body.description,
    categoryId: req.body.categoryId
  };

  MenuItem.create(menuItem)
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while creating the MenuItem."
      })
    );
};

exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  MenuItem.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving menu items."
      })
    );
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  MenuItem.findByPk(id)
    .then((data) => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find MenuItem with id=${id}.`
        });
      }
    })
    .catch(() =>
      res.status(500).send({
        message: `Error retrieving MenuItem with id=${id}`
      })
    );
};

exports.update = (req, res) => {
  const id = req.params.id;

  MenuItem.update(req.body, { where: { id: id } })
    .then((num) => {
      if (num == 1) {
        res.send({ message: "MenuItem was updated successfully." });
      } else {
        res.send({
          message: `Cannot update MenuItem with id=${id}. Maybe MenuItem was not found or req.body is empty!`
        });
      }
    })
    .catch(() =>
      res.status(500).send({
        message: `Error updating MenuItem with id=${id}`
      })
    );
};

exports.delete = (req, res) => {
  const id = req.params.id;

  MenuItem.destroy({ where: { id: id } })
    .then((num) => {
      if (num == 1) {
        res.send({ message: "MenuItem was deleted successfully!" });
      } else {
        res.send({
          message: `Cannot delete MenuItem with id=${id}. Maybe MenuItem was not found!`
        });
      }
    })
    .catch(() =>
      res.status(500).send({
        message: `Could not delete MenuItem with id=${id}`
      })
    );
};

exports.deleteAll = (req, res) => {
  MenuItem.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} MenuItems were deleted successfully!` }))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while removing all menu items."
      })
    );
};

// Получить название категории для позиции меню по id позиции
exports.getCategoryName = (req, res) => {
  const id = req.params.id;

  db.sequelize
    .query(
      "SELECT mc.name FROM menucategories mc LEFT JOIN menuitems mi ON mc.id = mi.category_id WHERE mi.id = :id",
      {
        replacements: { id: id },
        type: QueryTypes.SELECT
      }
    )
    .then((result) => {
      if (!result || result.length === 0) {
        res.status(404).send({ message: `Cannot find MenuItem or category for id=${id}.` });
        return;
      }
      res.send({ name: result[0].name ? result[0].name : "NO_NAME_ERROR" });
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting category name."
      });
    });
};

// Постраничная выгрузка позиций меню
exports.findAllPaged = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const size = parseInt(req.query.size) || 10;
  const offset = (page - 1) * size;

  try {
    const { count, rows } = await MenuItem.findAndCountAll({
      limit: size,
      offset: offset,
      order: [["id", "ASC"]]
    });

    res.json({
      totalPages: Math.ceil(count / size),
      totalItems: count,
      currentPage: page,
      items: rows
    });
  } catch (error) {
    console.error("Error fetching items:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Получить всю запись категории с маппингом на модель MenuCategory
exports.getCategory = (req, res) => {
  const id = req.params.id;

  db.sequelize
    .query(
      "SELECT mc.* FROM menucategories mc LEFT JOIN menuitems mi ON mc.id = mi.category_id WHERE mi.id = :id",
      {
        model: MenuCategory,
        mapToModel: true,
        replacements: { id: id },
        type: QueryTypes.SELECT
      }
    )
    .then((result) => {
      if (!result || result.length === 0) {
        res.status(404).send({ message: `Cannot find category for menuItem id=${id}.` });
        return;
      }
      res.send(result[0]);
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting category."
      });
    });
};

exports.findByCategoryRaw = (req, res) => {
  const categoryId = Number(req.params.categoryId);

  db.sequelize
    .query(
      "SELECT mi.* FROM menuitems mi WHERE mi.category_id = :categoryId ORDER BY mi.id",
      {
        replacements: { categoryId },
        model: MenuItem,
        mapToModel: true,
        type: QueryTypes.SELECT
      }
    )
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Error retrieving menu items by category."
      })
    );
};

exports.searchByNameRaw = (req, res) => {
  const q = req.query.q || "";

  db.sequelize
    .query(
      "SELECT mc.* FROM menucategories mc WHERE mc.name ILIKE :pattern ORDER BY mc.id",
      {
        replacements: { pattern: `%${q}%` },
        model: MenuCategory,
        mapToModel: true,
        type: QueryTypes.SELECT
      }
    )
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Error searching menu categories."
      })
    );
};