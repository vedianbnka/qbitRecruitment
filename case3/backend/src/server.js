const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");
const cors = require("cors");
const { sequelize } = require("./models");

require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
}));

const PORT = process.env.PORT;

app.use("/api/auth", require("./router/auth.route"));
app.use("/api/product", require("./router/product.route"));
app.use("/api/category", require("./router/category.route"));

app.use("/product", express.static(path.join(__dirname, "..", "product")));

sequelize
  .authenticate()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Unable to connect to the database:", err);
  });
