import dotenv from "dotenv";
import { EnvironmentVariableError } from "src/utils/error";
import { z } from "zod";

dotenv.config();

const environmentVariableSchema = z.object({
  EXPRESS_SERVER_PORT: z.string().trim().min(1),
  MONGODB_CONNECTION_STRING: z.string().trim().min(1),
  JWT_ACCESS: z.string().trim().min(1),
  JWT_REFRESH: z.string().trim().min(1),
  NODE_DEV: z.enum(["development", "production", "test"]).default("development"),
});

try {
  environmentVariableSchema.parse(process.env);
} catch (error) {
  throw new EnvironmentVariableError("Please provide all environment variables!");
}

type EnvSchemaType = z.infer<typeof environmentVariableSchema>;

declare global {
  namespace NodeJS {
    interface ProcessEnv extends EnvSchemaType {}
  }
}

export const { EXPRESS_SERVER_PORT, MONGODB_CONNECTION_STRING, JWT_ACCESS, JWT_REFRESH, NODE_ENV } =
  process.env;
