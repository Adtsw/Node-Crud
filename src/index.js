import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import errorHandling from "./middleware/errorHandling.js";
import { createTable } from "./data/createUserTable.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5001;

//Middlewares
app.use(cors());
app.use(express.json());

//Routes
app.use("/api", userRoutes);

//Error handling middleware
app.use(errorHandling);

// Create user table if it doesn't exist
createTable();

//Testing postgres connection
app.get("/", async (req, res) => {
  const result = await pool.query("SELECT current_database()");
  console.log(result.rows[0]);
  res.send(`Connected to database: ${result.rows[0].current_database}`);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
