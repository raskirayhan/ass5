import dotenv from "dotenv";
dotenv.config();

const nodeEnv = process.env.NODE_ENV || "development";
const jwtSecret = process.env.JWT_SECRET || "development-only-secret";

if (nodeEnv === "production" && !process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET must be configured in production");
}

export const config = {
  port: parseInt(process.env.PORT || "3000", 10),
  nodeEnv,
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  stripeSecretKey: process.env.STRIPE_SECRET_KEY || "",
  stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET || "",
  sslCommerzStoreId: process.env.SSLCOMMERZ_STORE_ID || "",
  sslCommerzStorePassword: process.env.SSLCOMMERZ_STORE_PASSWORD || "",
  sslCommerzIsLive: process.env.SSLCOMMERZ_IS_LIVE === "true",
  clientUrl: process.env.CLIENT_URL || "http://localhost:3000",
};
