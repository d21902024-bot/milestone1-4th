import express from"express";
import mongoose from"mongoose";
import dotenv from"dotenv";

import connectDB from "./config/db.js";

const assignmentRoutes = require("./routes/assignmentRoutes");
const submissionRoutes = require("./routes/submissionRoutes");

const logger = require("./middleware/logger");

dotenv.config();

connectDB();

const app = express();

app.use(express.json());

app.use(logger);

app.use("/assignments", assignmentRoutes);

app.use("/submissions", submissionRoutes);

const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Server is working");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});