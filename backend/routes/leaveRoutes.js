import express from "express";
import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import {
    createLeave,
    getLeaves,
    updateLeaveStatus,
    downloadDocument,
    getApprovedLeaves,
} from "../controllers/leaveController.js";

const router = express.Router();

router.post("/", protect, upload.single("document"), createLeave);
router.get("/", protect, getLeaves);
router.put("/:id/status", protect, updateLeaveStatus);
router.get("/:id/document", protect, downloadDocument);
router.get("/approved/calendar", protect, getApprovedLeaves);

export default router;
