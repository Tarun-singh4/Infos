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
};