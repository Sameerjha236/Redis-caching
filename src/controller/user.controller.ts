import { Request, Response } from "express";

export const getUserProfile = async (req: Request, res: Response) => {
  const userId = req.params.id;
  res.status(200).json({
    id: userId,
    name: "Sameer Jha",
    role: "Software Engineer",
    status: "Active",
  });
};
