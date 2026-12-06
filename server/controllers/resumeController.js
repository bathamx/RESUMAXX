
import fs from "fs/promises";

import Resume from "../models/Resume.js";
import extractPDFText from "../services/pdfService.js";
import analyzeResume from "../services/geminiService.js";

export const uploadResume = async (req, res) => {
  let uploadedFilePath = null;
  let savedResumeId = null;

  try {
    // Check uploaded file
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF resume.",
      });
    }

    uploadedFilePath = req.file.path;

    // Get form data
    const { jobRole, jobDescription = "" } = req.body;

    if (!jobRole || !jobRole.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please select a target job role.",
      });
    }

    // Step 1: Extract PDF text
    const extractedText = await extractPDFText(uploadedFilePath);

    // Step 2: Save resume in MongoDB
    const resume = await Resume.create({
      user: req.user._id,
      originalName: req.file.originalname,
      storedName: req.file.filename,
      filePath: uploadedFilePath,
      fileSize: req.file.size,
      extractedText,
      jobRole: jobRole.trim(),
      jobDescription: jobDescription.trim(),
      status: "processing",
    });

    savedResumeId = resume._id;

    // Step 3: Analyze resume using Gemini
    try {
      const analysis = await analyzeResume({
        resumeText: extractedText,
        jobRole: resume.jobRole,
        jobDescription: resume.jobDescription,
      });

      // Step 4: Save AI analysis in MongoDB
      resume.analysis = analysis;
      resume.overallScore = analysis.overallScore;
      resume.status = "completed";

      await resume.save();

      // Step 5: Send result to frontend
      return res.status(201).json({
        success: true,
        message: "Resume analyzed successfully!",
        resume: {
          id: resume._id,
          originalName: resume.originalName,
          jobRole: resume.jobRole,
          fileSize: resume.fileSize,
          status: resume.status,
          overallScore: resume.overallScore,
          analysis: resume.analysis,
          createdAt: resume.createdAt,
        },
      });
    } catch (aiError) {
      // Keep uploaded resume even if AI analysis fails
      resume.status = "failed";
      await resume.save();

      console.error("AI analysis error:", aiError.message);

      return res.status(502).json({
        success: false,
        message:
          "Your resume was uploaded, but AI analysis failed. Please try again.",
        resumeId: resume._id,
      });
    }
  } catch (error) {
    console.error("Resume upload error:", error.message);

    return res.status(500).json({
      success: false,
      message:
        error.message || "Unable to process your resume.",
    });
  } finally {
    // Delete file only if it was never saved in MongoDB
    if (uploadedFilePath && !savedResumeId) {
      try {
        await fs.unlink(uploadedFilePath);
      } catch (cleanupError) {
        if (cleanupError.code !== "ENOENT") {
          console.error(
            "File cleanup failed:",
            cleanupError.message
          );
        }
      }
    }
  }
};


import mongoose from "mongoose";

// Get all resumes uploaded by the logged-in user

// Get all resumes uploaded by the logged-in user
export const getMyResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({
      user: req.user._id,
    })
      .select(
        "originalName jobRole overallScore status createdAt fileSize analysis.jobMatchScore"
      )
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: resumes.length,
      resumes,
    });
  } catch (error) {
    console.error("Resume history error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch resume history.",
    });
  }
};


// Get one resume and its analysis
export const getResumeById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid resume ID.",
      });
    }

    const resume = await Resume.findOne({
      _id: id,
      user: req.user._id,
    }).select("-extractedText -filePath -storedName");

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found.",
      });
    }

    return res.status(200).json({
      success: true,
      resume,
    });
  } catch (error) {
    console.error("Resume details error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch resume details.",
    });
  }
};
