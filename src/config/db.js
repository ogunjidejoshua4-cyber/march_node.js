const mongoose = require("mongoose");
const envObj = require("./env");

/**
 * connectDb - connects to MongoDB and retries transient DNS/network errors.
 * Throws on unrecoverable errors so the caller can decide to exit.
 */
const connectDb = async (options = {}) => {
  const maxRetries = options.maxRetries ?? 5;
  const baseDelay = options.baseDelay ?? 2000; // ms

  if (!envObj.mongoDbUrl) {
    throw new Error("Missing MONGODB_URL in environment variables");
  }

  let attempt = 0;
  while (true) {
    try {
      await mongoose.connect(envObj.mongoDbUrl);
      console.log("MongoDb connected");
      return;
    } catch (err) {
      attempt += 1;
      console.error("MongoDB connection failed:", err.message || err);

      const retryableCodes = ["ESERVFAIL", "ETIMEOUT", "EAI_AGAIN", "ENOTFOUND"];
      const isRetryable = retryableCodes.includes(err.code) || /srv/i.test(err.message || "");

      if (attempt >= maxRetries || !isRetryable) {
        // Give caller the full error to act on (log / exit)
        throw err;
      }

      const wait = baseDelay * attempt;
      console.log(`Retrying DB connection in ${wait}ms (attempt ${attempt}/${maxRetries})`);
      await new Promise((r) => setTimeout(r, wait));
    }
  }
};

module.exports = connectDb;