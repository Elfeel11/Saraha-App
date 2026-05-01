import {
  TOKEN_SIGNATURE_ADMIN_ACCESS,
  TOKEN_SIGNATURE_ADMIN_REFRESH,
  TOKEN_SIGNATURE_USER_ACCESS,
  TOKEN_SIGNATURE_USER_REFRESH,
} from "../../../config/app.config.js";
import { RoleEnum } from "../Enums/user.enums.js";
import jwt from "jsonwebtoken";

export function getSignature(role = RoleEnum.User) {
  let refreshSignature = "";
  let accessSignature = "";
  switch (role) {
    case RoleEnum.User:
      refreshSignature = TOKEN_SIGNATURE_USER_REFRESH;
      accessSignature = TOKEN_SIGNATURE_USER_ACCESS;
      break;
    case RoleEnum.Admin:
      refreshSignature = TOKEN_SIGNATURE_ADMIN_REFRESH;
      accessSignature = TOKEN_SIGNATURE_ADMIN_ACCESS;
      break;
  }

  return { accessSignature, refreshSignature };
}

export function generateToken({ payload = {}, signature, options = {} }) {
  return jwt.sign(payload, signature, options);
}

export function verifyToken({ token, signature }) {
  return jwt.verify(token, signature);
}

export function decodeToken(token) {
  return jwt.decode(token);
}
