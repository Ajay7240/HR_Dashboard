import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import protect from "../middleware/authMiddleware.js";
import {
    createCandidate,
    getCandidates,
    downloadResume,
    promoteCandidate,
} from "../controllers/candidateController.js";

const router = express.Router();

router.post("/", protect, upload.single("resume"), createCandidate);
router.get("/", protect, getCandidates);
router.get("/:id/resume", protect, downloadResume);
router.post("/:id/promote", protect, promoteCandidate);

export default router;
