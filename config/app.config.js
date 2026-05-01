import dotenv from "dotenv";
import path from "node:path";

dotenv.config({ path: path.resolve("./config/.env.dev") });

export const SEVER_PORT = process.env.SEVER_PORT || 3000;
export const NODE_ENV = process.env.NODE_ENV;
export const DB_URL = process.env.DB_URL || 3000;
export const SALT_ROUND = parseInt(process.env.SALT_ROUND) || 10;
export const ECRYPTION_kEY = process.env.ECRYPTION_kEY;
export const TOKEN_SIGNATURE_USER_ACCESS =
  process.env.TOKEN_SIGNATURE_USER_ACCESS;
export const TOKEN_SIGNATURE_ADMIN_ACCESS =
  process.env.TOKEN_SIGNATURE_ADMIN_ACCESS;
export const TOKEN_SIGNATURE_USER_REFRESH =
  process.env.TOKEN_SIGNATURE_USER_REFRESH;
export const TOKEN_SIGNATURE_ADMIN_REFRESH =
  process.env.TOKEN_SIGNATURE_ADMIN_REFRESH;
