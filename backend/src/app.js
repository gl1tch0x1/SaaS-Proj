import compression from "compression";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";

import { requireAuth } from "./middleware/auth.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { requireUserContext } from "./middleware/userContext.js";
import authRoutes from "./routes/auth.js";
import categoriesRoutes from "./routes/categories.js";
import dashboardRoutes from "./routes/dashboard.js";
import discountsRoutes from "./routes/discounts.js";
import healthRoutes from "./routes/health.js";
import productsRoutes from "./routes/products.js";

const app = express();

app.use(helmet());
app.use(compression());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "*"
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(morgan("tiny"));
app.use(
  rateLimit({
    windowMs: 60 * 1000,
    limit: 120,
    standardHeaders: true
  })
);

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", requireAuth, requireUserContext, dashboardRoutes);
app.use("/api/products", requireAuth, requireUserContext, productsRoutes);
app.use("/api/categories", requireAuth, requireUserContext, categoriesRoutes);
app.use("/api/discounts", requireAuth, requireUserContext, discountsRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
