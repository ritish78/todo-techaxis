import express from "express";

import { EXPRESS_SERVER_PORT } from "./config";
import connectMongo from "./db";
import { JWTData } from "./types/jwt";

//Routes
import authRoute from "./routes/auth";
import todoRoute from "./routes/todo";

const app = express();

app.use(express.json());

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

app.listen(EXPRESS_SERVER_PORT, () => {
  console.log("Server running on port: ", EXPRESS_SERVER_PORT);
});
