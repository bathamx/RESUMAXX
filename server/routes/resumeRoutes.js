
import express from "express";

import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

import {
  uploadResume,
  getMyResumes,
  getResumeById,
} from "../controllers/resumeController.js";

const router = express.Router();

// All resume routes require authentication
router.use(protect);

// Upload and analyze resume
router.post("/upload", upload.single("resume"), uploadResume);

// Get logged-in user's resume history
router.get("/", getMyResumes);

// Get one resume's analysis
router.get("/:id", getResumeById);

export default router;
