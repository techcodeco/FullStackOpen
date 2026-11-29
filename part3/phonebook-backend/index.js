require("dotenv").config();

const app = require("./app");
const config = require("./utils/config");
const logger = require("./utils/logger");
const mongoose = require("mongoose");

const start = async () => {
  if (!config.MONGODB_URI) {
    logger.error(
      "MONGODB_URI is missing. Copy .env.example to .env and configure MongoDB Atlas.",
    );
    process.exit(1);
  }

  try {
    await mongoose.connect(config.MONGODB_URI);
    logger.info("Connected to MongoDB");

    const server = app.listen(config.PORT, "0.0.0.0", () => {
      logger.info(`Server running on port ${config.PORT}`);
    });
    const shutdown = async (signal) => {
      logger.info(`${signal} received. Closing HTTP server...`);
      server.close(async () => {
        await mongoose.connection.close();
        logger.info("HTTP server and MongoDB connection closed");
        process.exit(0);
      });
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    logger.error(`Unable to connect to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

start();
