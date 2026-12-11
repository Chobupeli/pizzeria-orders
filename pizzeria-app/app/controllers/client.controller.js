const db = require("../models");
const Client = db.clients;
const Op = db.Sequelize.Op;

// Создать и сохранить нового клиента
exports.create = (req, res) => {
  if (!req.body.fullName) {
    res.status(400).send({
      message: "fullName can not be empty!"
    });
    return;
  }

  const client = {
    fullName: req.body.fullName,
    phone: req.body.phone,
    address: req.body.address
  };

  Client.create(client)
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Client."
      });
    });
};

// Получить всех клиентов (с опциональным фильтром по ?fullName=...)
exports.findAll = (req, res) => {
  const fullName = req.query.fullName;
  const condition = fullName ? { fullName: { [Op.iLike]: `%${fullName}%` } } : null;

  Client.findAll({ where: condition })
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving clients."
      });
    });
};

// Получить одного клиента по id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Client.findByPk(id)
    .then((data) => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Client with id=${id}.`
        });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message: `Error retrieving Client with id=${id}`
      });
    });
};

// Обновить клиента по id
exports.update = (req, res) => {
  const id = req.params.id;

  Client.update(req.body, {
    where: { id: id }
  })
    .then((num) => {
      if (num == 1) {
        res.send({
          message: "Client was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update Client with id=${id}. Maybe Client was not found or req.body is empty!`
        });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message: `Error updating Client with id=${id}`
      });
    });
};

// Удалить клиента по id
exports.delete = (req, res) => {
  const id = req.params.id;

  Client.destroy({
    where: { id: id }
  })
    .then((num) => {
      if (num == 1) {
        res.send({
          message: "Client was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete Client with id=${id}. Maybe Client was not found!`
        });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message: `Could not delete Client with id=${id}`
      });
    });
};

// Удалить всех клиентов
exports.deleteAll = (req, res) => {
  Client.destroy({
    where: {},
    truncate: false
  })
    .then((nums) => {
      res.send({ message: `${nums} Clients were deleted successfully!` });
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all clients."
      });
    });
};