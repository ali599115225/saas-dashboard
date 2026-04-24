// backend/config/security.js

import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

export const securityMiddleware = (app) => {
  app.use(
    cors({
      origin: "http://localhost:3000",
      credentials: true,
    })
  );

  app.use(helmet());

  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 200,
    })
  );
};
