import pino from "pino";
import {env} from "../../config/env.js";

export const logger = pino({
    level: env.LOG_LEVEL,
    redact: {
        paths: [
            "password",
            "token",
            "authorization",
            "payload.password",
            "payload.token"
        ],
        censor: "[REDACTED]"
    },
    base: {
        service: "reliable-job-queue",
        environment: env.NODE_ENV
    },
    timestamp: pino.stdTimeFunctions.isoTime
});