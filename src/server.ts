import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import { connectRedis } from "./config/redis";

const startServer = async () => {
  const PORT = process.env.PORT || 5001;

  await connectRedis();

  app.listen(PORT, () => {
    console.log("Server running on port ", PORT);
  });
};

startServer();
