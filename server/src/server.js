import "dotenv/config";
import app from "./app.js";
import { logger } from './logger.js';

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  logger.info("InterviewAI API started", {
    port: PORT,
    environment: process.env.NODE_ENV || "development",
    logLevel: process.env.LOG_LEVEL || (process.env.NODE_ENV === "production" ? "info" : "debug"),
  });
});