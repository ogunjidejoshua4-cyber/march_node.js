const dotenv = require("dotenv");
dotenv.config();

const envObj = {
  port: process.env.PORT,
  mongoDbUrl: process.env.MONGODB_URL,
  jwtSecretKey: process.env.JWT_SECRET,
  jwtExpries: process.env.JWT_EXPIRES_IN,
  cloudName: process.env.CLOUD_NAME,
  cloudinaryApiKey: process.env.CLOUDINARY_API_KEY || process.env.CLOUD_API_KEY,
  cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET || process.env.CLOUD_API_SECRET,
  appPassword: process.env.APP_PASSWORD,
  appEMail: process.env.APP_EMAIL,
  // appPassword:
};

module.exports = envObj;

// https://chatgpt.com/gg/v/69d667a9507481a392de7afa29e83595?token=9mEeYy1lQ9waNCjGQq5MMw
