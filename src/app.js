import express from "express";
import helmet from "helmet";
import cors from "cors";
import pinoHttp from "pino-http";
import jobRoutes from "./modules/jobs/job_routes.js"

import {env} from "../src/config/env.js";
import {logger} from "../src/shared/logger/logger.js";
import {errorHandler} from "./shared/middleware/error_handler_middleware.js";


const app = express();

// Security-related HTTP headers
app.use(helmet());

// Cross-Origin Resource Sharing
app.use(
  cors({
    origin: env.CORS_ORIGIN,
  })
);

// Parse incoming JSON requests
app.use(
  express.json({
    limit: "1mb",
  })
);

// Parse URL-encoded request bodies
app.use(
  express.urlencoded({
    extended: false,
    limit: "1mb",
  })
);

// HTTP request logging
app.use(
  pinoHttp({
    logger,
  })
);

// Basic health-check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Reliable Job Queue API is running",
  });
});

// Job Routes
app.use("/api/v1/jobs", jobRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found": ${req.method} ${req.originalUrl}`
  });
});

// Centralized(Global) Error Handler
app.use(errorHandler);

export default app;