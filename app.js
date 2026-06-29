const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const postRoutes = require("./routes/posts");
const authRoutes = require("./routes/auth");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/posts", postRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Blog API çalışıyor 🚀" });
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server ${PORT} portunda çalışıyor.`);
});