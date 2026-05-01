import { compare, hash } from "bcrypt";
import { SALT_ROUND } from "../../../config/app.config.js";

export async function hashValue({ plainText, round = SALT_ROUND }) {
  return await hash(plainText, round);
}

export async function compareValue({ plainvalue, hashedvalue }) {
  return await compare(plainvalue, hashedvalue);
}
