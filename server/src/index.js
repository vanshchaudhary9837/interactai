import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import { PORT } from "./config/server.config.js";
import testRoutes from "./routes/test.routes.js";

dotenv.config();

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Test root route
app.get("/", (req, res) => {
  res.send("Server is running...");
});

// Routes
app.use("/api/test", testRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
