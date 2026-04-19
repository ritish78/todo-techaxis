import express from "express";

import authRoute from "./routes/auth";
import { EXPRESS_SERVER_PORT } from "./config";
import connectMongo from "./db";

const app = express();

app.use(express.json());

connectMongo();

app.get("/ping", (req, res) => {
  return res.status(200).json({ message: "Pong!" });
});

app.use("/api/v1/auth", authRoute);

app.listen(EXPRESS_SERVER_PORT, () => {
  console.log("Server running on port: ", EXPRESS_SERVER_PORT);
});
