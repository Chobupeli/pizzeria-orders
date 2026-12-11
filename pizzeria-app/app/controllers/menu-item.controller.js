const db = require("../models");
const MenuItem = db.menuItems;
const Op = db.Sequelize.Op;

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
