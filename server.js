const express = require("express");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");
require("dotenv").config();

const app = express();

// middleware
app.use(express.json());

// database
connectDB();

// routes
app.use("/students", studentRoutes);

app.get("/", (req, res) => {
  res.send("Hostel Management Server Running");
});

// server start
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});