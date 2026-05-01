import {
  BadRequestException,
  UnAuthorizedException,
} from "../common/Response/response.js";
import {
  decodeToken,
  getSignature,
  verifyToken,
} from "../common/Security/token.js";
import * as DBRepo from "../DB/db.repository.js";
import { TokenType } from "./../common/Enums/token.enums.js";
import UserModel from "../DB/model/user.model.js";

export function authentication(tokenTypeParam = TokenType.Access) {
  return async (req, res, next) => {
    const { authorization } = req.headers;

    const [bearerKey, token] = authorization.split(" ");
    const decodedToken = decodeToken(token);

    if (bearerKey != "Bearer") {
      return BadRequestException("invalid Bearer Key");
    }
    const [userRole, tokenType] = decodedToken.aud;

    if (tokenType != tokenTypeParam) {
      return BadRequestException("invalid token type");
    }

    const { accessSignature, refreshSignature } = getSignature(userRole);
    const verfiedToken = verifyToken({
      token: token,
      signature:
        tokenType == TokenType.Access ? accessSignature : refreshSignature,
    });

    const user = await DBRepo.findById({
      model: UserModel,
      id: verfiedToken.sub,
    });

    if (!user) {
      return UnAuthorizedException("Account not found, go to signup");
    }

    req.user = user;

    next();
  };
}
