function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value || value.trim() === "") {
    throw new Error(
      `Missing required environment variable: ${name}. Add it to .env.[something].`,
    );
  }
  return value.trim();
}

const PORT = Number(requireEnv("PORT"));
if (!Number.isInteger(PORT)) {
  throw new Error("Invalid environment variable: PORT must be an integer.");
}

const DATABASE_PATH = requireEnv("DATABASE_PATH");

export const env = {
  PORT,
  DATABASE_PATH,
} as const;
