import { Router } from "express";
import * as userService from "./user.service.js";
import { successResponse } from "../../common/Response/response.js";
import { authentication } from "../../Middleware/authentication.middleware.js";
import { TokenType } from "../../common/Enums/token.enums.js";
import { authorization } from "../../Middleware/authorization.middleware.js";
import { RoleEnum } from "../../common/Enums/user.enums.js";

const userRouter = Router();

// userRouter.get("/", (req, res) => res.send("user Page"));

userRouter.get("/", authentication(), async (req, res) => {
  return successResponse({
    res,
    statusCode: 200,
    msg: "Done",
    data: req.user,
  });
});
userRouter.get(
  "/admin",
  authentication(),
  authorization(RoleEnum.Admin),
  async (req, res) => {
    return successResponse({
      res,
      statusCode: 200,
      msg: "Done",
      data: req.user,
    });
  },
);

userRouter.post(
  "/renew_token",
  authentication(TokenType.Refresh),
  async (req, res) => {
    const result = await userService.renewToken(
      req.user,
      `${req.protocol}://${req.host}`,
    );
    return successResponse({
      res,
      statusCode: 200,
      msg: "Done",
      data: result,
    });
  },
);

export default userRouter;
