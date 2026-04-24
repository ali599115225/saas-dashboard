import express from "express";
import { handleBotRequest } from "../controllers/botController.js";

const router = express.Router();

router.post("/webhook", handleBotRequest);

export default router;
