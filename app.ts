import express, { Application, Request, Response } from "express";
import cors from "cors";


import cookieParser from "cookie-parser";
import { authRouter } from "./app/modules/Auth/auth.router";
import { setupCors } from "./app/modules/Auth/cors";
import { assessmentRouter } from "./app/modules/Assessment/assessment.router";
import { medicationRouter } from './app/modules/Medications';
import { psychiatristRouter } from './app/modules/Psychiatrists';
const app: Application = express();
app.use(
  cors({
    origin: ["http://localhost:3000", ],
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

setupCors(app);
app.use("/api/v1", authRouter);
app.use("/api/v1/assessment", assessmentRouter);
app.use('/api/v1/medications', medicationRouter);
app.use('/api/v1/psychiatrists', psychiatristRouter);

export default app;
