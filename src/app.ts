import express, { Application, Request, Response } from "express";
import cookieParser from "cookie-parser";
import { authenticateToken } from "./middleware/auth.middleware";
import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";
import weatherRoutes from "./routes/weather.routes";

const app: Application = express();

app.use(express.json());
app.use(cookieParser());

app.get("/ping", (req: Request, res: Response) => {
  return res.send("pong");
});

app.use("/api/v1", authRoutes);

app.use("/api/v1/users", authenticateToken, userRoutes);
app.use("/api/v1/weather", authenticateToken, weatherRoutes);

export default app;
