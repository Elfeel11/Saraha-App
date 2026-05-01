import { RoleEnum } from "../common/Enums/user.enums.js";
import { ForbiddenException } from "../common/Response/response.js";

export function authorization(role = RoleEnum.User) {
  return (req, res, next) => {
    if (req.user.role != role) {
      return ForbiddenException("Don't have access to this API");
    }
    next();
  };
}
