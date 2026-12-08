import express from "express";
import helmet from "helmet";
import cors from "cors";
import pinoHttp from "pino-http";

import {env} from "../src/config/env.js";
import {logger} from "../src/shared/logger/logger.js";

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

export default app;