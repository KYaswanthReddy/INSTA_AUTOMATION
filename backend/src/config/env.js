/**
 * Runtime configuration loaded from environment variables with safe defaults.
 */
export const config = {
  port: Number(process.env.PORT) || 4000,
  nodeEnv: process.env.NODE_ENV || "development",
  allowedOrigin: process.env.ALLOWED_ORIGIN || "*",
  databaseUrl:
    process.env.DATABASE_URL || "postgres://postgres:postgres@localhost:5432/insta_automation",
  metaVerifyToken: process.env.META_VERIFY_TOKEN || "insta_automation_verify_token",
  dmMaxPerMinute: Number(process.env.DM_MAX_PER_MINUTE) || 30,
};
