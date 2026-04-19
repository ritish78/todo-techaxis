import express, { Request, Response, NextFunction } from "express";

import { EXPRESS_SERVER_PORT } from "./config";
import connectMongo from "./db";
import { JWTData } from "./types/jwt";
import cookies from "cookie-parser";
import cors from "cors";

//Routes
import authRoute from "./routes/auth";
import todoRoute from "./routes/todo";
import { AppError } from "./utils/error";

const app = express();

app.use(express.json());
app.use(cookies());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

connectMongo();

declare global {
  namespace Express {
    interface Request {
      user?: JWTData;
    }
  }
}

app.get("/ping", (req, res) => {
  return res.status(200).json({ message: "Pong!" });
});

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/todo", todoRoute);

app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({ name: error.name, message: error.message });
  }

  return res.status(500).json({ message: "Oops! Something went wrong in our side! Please try again!" });
});

app.listen(EXPRESS_SERVER_PORT, () => {
  console.log("Server running on port: ", EXPRESS_SERVER_PORT);
});
