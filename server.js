import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import webhookRoutes from "./routes/webhook.route.js";

dotenv.config();

const app = express();

// 🔥 IMPORTANT: webhook debugging middleware (ADD THIS)
app.use((req, res, next) => {
  console.log(`➡️ ${req.method} ${req.url}`);
  next();
});

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
app.use("/webhook", webhookRoutes);

// health check route
app.get("/", (req, res) => {
  res.send("WhatsApp AI Bot Running 🚀");
});

// connect database
connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});