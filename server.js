require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

const productRoutes = require("./routes/productRoutes");

app.use("/api/products", productRoutes);

app.listen(process.env.PORT, () => {
  console.log("Server berjalan di port", process.env.PORT);
});
