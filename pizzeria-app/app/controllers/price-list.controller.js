const db = require("../models");
const PriceList = db.priceLists;
const Op = db.Sequelize.Op;
const { QueryTypes } = require("sequelize");

exports.create = (req, res) => {
  if (!req.body.title || req.body.price === undefined) {
    res.status(400).send({
      message: "title and price can not be empty!"
    });
    return;
  }

  const priceList = {
    title: req.body.title,
    price: req.body.price,
    validFrom: req.body.validFrom
  };

  PriceList.create(priceList)
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while creating the PriceList."
      })
    );
};

exports.findAll = (req, res) => {
  const title = req.query.title;
  const condition = title ? { title: { [Op.iLike]: `%${title}%` } } : null;

  PriceList.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving price lists."
      })
    );
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  PriceList.findByPk(id)
    .then((data) => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find PriceList with id=${id}.`
        });
      }
    })
    .catch(() =>
      res.status(500).send({
        message: `Error retrieving PriceList with id=${id}`
      })
    );
};

exports.update = (req, res) => {
  const id = req.params.id;

  PriceList.update(req.body, { where: { id: id } })
    .then((num) => {
      if (num == 1) {
        res.send({ message: "PriceList was updated successfully." });
      } else {
        res.send({
          message: `Cannot update PriceList with id=${id}. Maybe PriceList was not found or req.body is empty!`
        });
      }
    })
    .catch(() =>
      res.status(500).send({
        message: `Error updating PriceList with id=${id}`
      })
    );
};

exports.delete = (req, res) => {
  const id = req.params.id;

  PriceList.destroy({ where: { id: id } })
    .then((num) => {
      if (num == 1) {
        res.send({ message: "PriceList was deleted successfully!" });
      } else {
        res.send({
          message: `Cannot delete PriceList with id=${id}. Maybe PriceList was not found!`
        });
      }
    })
    .catch(() =>
      res.status(500).send({
        message: `Could not delete PriceList with id=${id}`
      })
    );
};

exports.deleteAll = (req, res) => {
  PriceList.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} PriceLists were deleted successfully!` }))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while removing all price lists."
      })
    );
};

exports.findUpToPriceRaw = (req, res) => {
  const maxPrice = Number(req.params.maxPrice);

  db.sequelize
    .query(
      "SELECT p.* FROM pricelists p WHERE p.price <= :maxPrice ORDER BY p.price ASC",
      {
        replacements: { maxPrice },
        model: PriceList,
        mapToModel: true,
        type: QueryTypes.SELECT
      }
    )
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Error retrieving price list items."
      })
    );
};