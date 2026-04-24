import morgan from "morgan";

export function requestLogger(app) {
  app.use(morgan("dev"));
}

export function errorHandler(err, req, res, next) {
  console.error("🔥 Error:", err);
  res.status(500).json({ message: "Internal Server Error", error: err.message });
}
