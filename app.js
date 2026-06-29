const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const postRoutes = require("./routes/posts");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/posts", postRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Blog API çalışıyor 🚀" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server ${PORT} portunda çalışıyor.`);
});