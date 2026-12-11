const db = require("../models");
const Order = db.orders;
const Op = db.Sequelize.Op;
const { QueryTypes } = require("sequelize");

exports.create = (req, res) => {
  if (!req.body.orderNumber) {
    res.status(400).send({
      message: "orderNumber can not be empty!"
    });
    return;
  }

  const order = {
    orderNumber: req.body.orderNumber,
    status: req.body.status,
    totalAmount: req.body.totalAmount,
    clientId: req.body.clientId,
    courierId: req.body.courierId
  };

  Order.create(order)
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Order."
      })
    );
};

exports.findAll = (req, res) => {
  const orderNumber = req.query.orderNumber;
  const condition = orderNumber ? { orderNumber: { [Op.iLike]: `%${orderNumber}%` } } : null;

  Order.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving orders."
      })
    );
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Order.findByPk(id)
    .then((data) => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Order with id=${id}.`
        });
      }
    })
    .catch(() =>
      res.status(500).send({
        message: `Error retrieving Order with id=${id}`
      })
    );
};

exports.update = (req, res) => {
  const id = req.params.id;

  Order.update(req.body, { where: { id: id } })
    .then((num) => {
      if (num == 1) {
        res.send({ message: "Order was updated successfully." });
      } else {
        res.send({
          message: `Cannot update Order with id=${id}. Maybe Order was not found or req.body is empty!`
        });
      }
    })
    .catch(() =>
      res.status(500).send({
        message: `Error updating Order with id=${id}`
      })
    );
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Order.destroy({ where: { id: id } })
    .then((num) => {
      if (num == 1) {
        res.send({ message: "Order was deleted successfully!" });
      } else {
        res.send({
          message: `Cannot delete Order with id=${id}. Maybe Order was not found!`
        });
      }
    })
    .catch(() =>
      res.status(500).send({
        message: `Could not delete Order with id=${id}`
      })
    );
};

exports.deleteAll = (req, res) => {
  Order.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} Orders were deleted successfully!` }))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while removing all orders."
      })
    );
};

exports.findByClientRaw = (req, res) => {
  const clientId = Number(req.params.clientId);

  db.sequelize
    .query(
      "SELECT o.* FROM orders o WHERE o.client_id = :clientId ORDER BY o.id DESC",
      {
        replacements: { clientId },
        model: Order,
        mapToModel: true,
        type: QueryTypes.SELECT
      }
    )
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Error retrieving orders by client."
      })
    );
};

exports.findByStatusAndAmountRaw = (req, res) => {
  const status = req.query.status || "new";
  const minAmount = Number(req.query.minAmount || 0);

  db.sequelize
    .query(
      "SELECT o.* FROM orders o WHERE o.status = :status AND o.total_amount >= :minAmount ORDER BY o.id",
      {
        replacements: { status, minAmount },
        model: Order,
        mapToModel: true,
        type: QueryTypes.SELECT
      }
    )
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Error filtering orders."
      })
    );
};