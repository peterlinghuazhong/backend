const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// middleware
app.use(express.json());
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);

mongoose
  .connect("mongodb://127.0.0.1:27017/studentmanagement")
  .then(() => console.log(" MongoDB connected"))
  .catch((err) => console.log("DB error:", err.message));

// routes
app.use("/api/students", require("./routes/studentRoutes"));

// start server
app.listen(5000, () => {
  console.log(" Server running on port 5000");
});
