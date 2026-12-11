const db = require("../models");
const Courier = db.couriers;
const Op = db.Sequelize.Op;
const { QueryTypes } = require("sequelize");

exports.create = (req, res) => {
  if (!req.body.fullName || !req.body.phone) {
    res.status(400).send({
      message: "fullName and phone can not be empty!"
    });
    return;
  }

  const courier = {
    fullName: req.body.fullName,
    phone: req.body.phone,
    vehicleType: req.body.vehicleType
  };

  Courier.create(courier)
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Courier."
      })
    );
};

exports.findAll = (req, res) => {
  const fullName = req.query.fullName;
  const condition = fullName ? { fullName: { [Op.iLike]: `%${fullName}%` } } : null;

  Courier.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving couriers."
      })
    );
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Courier.findByPk(id)
    .then((data) => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Courier with id=${id}.`
        });
      }
    })
    .catch(() =>
      res.status(500).send({
        message: `Error retrieving Courier with id=${id}`
      })
    );
};

exports.update = (req, res) => {
  const id = req.params.id;

  Courier.update(req.body, { where: { id: id } })
    .then((num) => {
      if (num == 1) {
        res.send({ message: "Courier was updated successfully." });
      } else {
        res.send({
          message: `Cannot update Courier with id=${id}. Maybe Courier was not found or req.body is empty!`
        });
      }
    })
    .catch(() =>
      res.status(500).send({
        message: `Error updating Courier with id=${id}`
      })
    );
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Courier.destroy({ where: { id: id } })
    .then((num) => {
      if (num == 1) {
        res.send({ message: "Courier was deleted successfully!" });
      } else {
        res.send({
          message: `Cannot delete Courier with id=${id}. Maybe Courier was not found!`
        });
      }
    })
    .catch(() =>
      res.status(500).send({
        message: `Could not delete Courier with id=${id}`
      })
    );
};

exports.deleteAll = (req, res) => {
  Courier.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} Couriers were deleted successfully!` }))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while removing all couriers."
      })
    );
};

exports.findByVehicleRaw = (req, res) => {
  const vehicleType = req.params.vehicleType;

  db.sequelize
    .query(
      "SELECT c.* FROM couriers c WHERE c.vehicle_type ILIKE :vehicleType ORDER BY c.id",
      {
        replacements: { vehicleType },
        model: Courier,
        mapToModel: true,
        type: QueryTypes.SELECT
      }
    )
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Error retrieving couriers by vehicle type."
      })
    );
};