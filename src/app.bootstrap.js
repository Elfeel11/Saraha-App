import express from "express";
import { SEVER_PORT } from "../config/app.config.js";
import testDbConnection from "./DB/Connection.js";
import authRouter from "./Modules/auth/auth.controller.js";
import { globalErrorHandling } from "./common/Response/response.js";
import userRouter from "./Modules/user/user.controler.js";
import cors from "cors";

export async function bootstrap() {
  const server = express();
  await testDbConnection();

  server.use(express.json(), cors());

  server.use("/auth", authRouter);
  server.use("/user", userRouter);

  server.use(globalErrorHandling);

  server.use((req, res, next) => {
    res.status(404).json({ error: "Endpoint not found" });
  });

  server.listen(SEVER_PORT, () => {
    console.log(`Server is running on port :: ${SEVER_PORT}`);
  });
}
