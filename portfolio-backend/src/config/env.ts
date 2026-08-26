import "dotenv/config";

function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function optional(name: string): string | undefined {
  const value = process.env[name];
  return value === undefined || value === "" ? undefined : value;
}

export const env = {
  nodeEnv: required("NODE_ENV", "development"),
  port: Number(required("PORT", "4000")),
  frontendOrigin: required("FRONTEND_ORIGIN", "http://localhost:5173"),

  aiProviderApiKey: optional("AI_PROVIDER_API_KEY"),
  aiModel: optional("AI_MODEL"),

  emailProviderApiKey: optional("EMAIL_PROVIDER_API_KEY"),
  emailFromAddress: optional("EMAIL_FROM_ADDRESS"),
  emailFromName: optional("EMAIL_FROM_NAME"),
  adminEmail: optional("ADMIN_EMAIL"),

  databaseUrl: required("DATABASE_URL", "mongodb://localhost:27017/portfolio"),

  jwtSecret: required("JWT_SECRET", "dev-only-insecure-secret-change-me"),
  sessionCookieName: required("SESSION_COOKIE_NAME", "portfolio_session"),

  // Used only once, at first boot, to create the admin account if none
  // exists yet. Never stored — only the resulting hash is persisted.
  adminInitialPassword: optional("ADMIN_INITIAL_PASSWORD"),

  loginRateLimitPer15Min: Number(required("LOGIN_RATE_LIMIT_PER_15_MIN", "10")),
  contactFormRateLimitPerHour: Number(required("CONTACT_FORM_RATE_LIMIT_PER_HOUR", "5")),
};