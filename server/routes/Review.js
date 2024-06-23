import express from "express";
import { requireAuth } from "../middleware/authRequired.js";
import { AddReview } from "../controllers/ReviewController.js";

const router = express.Router();

router.use(requireAuth);

router.post("/add", AddReview);

export default router;
