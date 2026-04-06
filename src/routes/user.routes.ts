import { Router } from "express";
import { getUserProfile } from "../controller/user.controller";

const router = Router();

router.get("/:id", getUserProfile);

export default router;
