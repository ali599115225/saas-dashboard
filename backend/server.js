// backend/server.js

import express from "express";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";

// Security Layer
import { securityMiddleware } from "./config/security.js";

// Logging Layer
import { requestLogger, errorHandler } from "./middleware/logging.js";

// Routes
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

// App Init
const app = express();

// Resolve dirname (ESM)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Core Middlewares
app.use(express.json());
app.use(cookieParser());

// 🔐 Security Middleware (Helmet + CORS + Rate Limit)
securityMiddleware(app);

// 📝 Request Logging (Morgan → Winston)
requestLogger(app);

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

// Static Frontend (Production)
app.use(express.static(path.join(__dirname, "../frontend/dist")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});

// ❗ Global Error Handler
app.use(errorHandler);

export default app;
