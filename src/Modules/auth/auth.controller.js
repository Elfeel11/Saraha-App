import { Router } from "express";
import * as authService from "./auth.service.js";
import { successResponse } from "../../common/Response/response.js";
import { validation } from "../../Middleware/validation.middleware.js";
import { loginSchema, signupSchema } from "./auth.validation.js";

const authRouter = Router();

authRouter.get("/", (req, res) => res.send("Auth Page"));

authRouter.post("/signUp", validation(signupSchema), async (req, res) => {
  const result = await authService.signUp(req.vbody);
  return successResponse({
    res,
    statusCode: 201,
    msg: "Created",
    data: result,
  });
});

authRouter.post("/signUp/gmail", async (req, res) => {
  const result = await authService.signUpWithGmail(req.body);
  return successResponse({
    res,
    statusCode: 200,
    msg: "Done",
    data: result,
  });
});

authRouter.post("/logIn", validation(loginSchema), async (req, res) => {
  const result = await authService.logIn(
    req.body,
    `${req.protocol}://${req.host}`,
  );
  return successResponse({
    res,
    statusCode: 200,
    data: result,
  });
});

export default authRouter;
