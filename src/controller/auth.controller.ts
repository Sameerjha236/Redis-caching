import { Request, Response } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = "secret_key";

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  if (password !== "123456" && email !== "sameer@gmail.com") {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const payload = {
    email: String(email),
    role: String("user"),
  };

  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });

  return res
    .cookie("token", token, {
      httpOnly: true,
      maxAge: 3600000,
    })
    .status(200)
    .json({ message: "Login successful" });
};
