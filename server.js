import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import webhookRoutes from "./routes/webhook.route.js";

dotenv.config();

const app = express();

// middleware
app.use(express.json());

app.use("/webhook", webhookRoutes);

// connect database
connectDB();

// health check route
app.get("/", (req, res) => {
  res.send("WhatsApp AI Bot Running 🚀");
});

// TODO: webhook route will come here next

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});