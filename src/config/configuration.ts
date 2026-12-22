import { envSchema, type Env } from "./env.schema.js";

export default (): Env => envSchema.parse(process.env);