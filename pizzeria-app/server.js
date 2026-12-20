require("dotenv").config();
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");

const app = express();

var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = require("./app/models");
db.sequelize.sync()
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });

app.get("/", (req, res) => {
  res.json({ message: "Welcome to pizzeria-app application." });
});

const PORT = process.env.NODE_DOCKER_PORT || 8080;

require("./app/routes/client.routes")(app);
require("./app/routes/courier.routes")(app);
require("./app/routes/menu-category.routes")(app);
require("./app/routes/menu-item.routes")(app);
require("./app/routes/order.routes")(app);
require("./app/routes/price-list.routes")(app);

const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "Pizzeria-APP API",
      version: "1.0.0",
      description: "API documentation for Pizzeria project"
    },
    servers: [
      {
        url: "http://localhost:6868"
      }
    ]
  },
  apis: ["./app/routes/*.routes.js"]
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});

require("./app/routes/client.routes")(app);