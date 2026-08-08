import { NODE_ENV } from "../../../config/app.config.js";

export function successResponse({ res, statusCode = 200, msg = "Done", data }) {
  return res.status(statusCode).json({ statusCode, msg, data });
}

export function globalErrorHandling(error, req, res, next) {
  return NODE_ENV == "dev"
    ? res
        .status(error.cause?.statusCode ?? 500)
        .json({ errMsg: error.message, error, errStack: error.stack })
    : res
        .status(error.cause?.statusCode ?? 500)
        .json({ errMsg: error.message, error, errStack: error.stack });
}

export function NotFoundException(msg) {
  throw Error(msg, { cause: { statusCode: 404 } });
}

export function BadRequestException(msg, err) {
  throw Error(msg, { cause: { statusCode: 400 } });
}

export function UnAuthorizedException(msg) {
  throw Error(msg, { cause: { statusCode: 401 } });
}

export function ConflictException(msg) {
  throw Error(msg, { cause: { statusCode: 409 } });
}

export function ForbiddenException(msg) {
  throw Error(msg, { cause: { statusCode: 403 } });
}
