const db = require("../models");
const MenuCategory = db.menuCategories;
const Op = db.Sequelize.Op;
const { QueryTypes } = require("sequelize");

exports.create = (req, res) => {
  if (!req.body.name) {
    res.status(400).send({
      message: "name can not be empty!"
    });
    return;
  }

  const menuCategory = {
    name: req.body.name,
    description: req.body.description,
    parentCategoryId: req.body.parentCategoryId
  };

  MenuCategory.create(menuCategory)
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while creating the MenuCategory."
      })
    );
};

exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  MenuCategory.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving menu categories."
      })
    );
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  MenuCategory.findByPk(id)
    .then((data) => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find MenuCategory with id=${id}.`
        });
      }
    })
    .catch(() =>
      res.status(500).send({
        message: `Error retrieving MenuCategory with id=${id}`
      })
    );
};

exports.update = (req, res) => {
  const id = req.params.id;

  MenuCategory.update(req.body, { where: { id: id } })
    .then((num) => {
      if (num == 1) {
        res.send({ message: "MenuCategory was updated successfully." });
      } else {
        res.send({
          message: `Cannot update MenuCategory with id=${id}. Maybe MenuCategory was not found or req.body is empty!`
        });
      }
    })
    .catch(() =>
      res.status(500).send({
        message: `Error updating MenuCategory with id=${id}`
      })
    );
};

exports.delete = (req, res) => {
  const id = req.params.id;

  MenuCategory.destroy({ where: { id: id } })
    .then((num) => {
      if (num == 1) {
        res.send({ message: "MenuCategory was deleted successfully!" });
      } else {
        res.send({
          message: `Cannot delete MenuCategory with id=${id}. Maybe MenuCategory was not found!`
        });
      }
    })
    .catch(() =>
      res.status(500).send({
        message: `Could not delete MenuCategory with id=${id}`
      })
    );
};

exports.deleteAll = (req, res) => {
  MenuCategory.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} MenuCategories were deleted successfully!` }))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while removing all menu categories."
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