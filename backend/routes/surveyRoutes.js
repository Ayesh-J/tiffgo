const express = require("express");
const router = express.Router();

const Survey = require("../models/Survey");

// Submit a survey
router.post("/", async (req, res) => {
  try {
    const data = req.body;

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return res.status(400).json({
        success: false,
        message: "Invalid survey data",
      });
    }

    const survey = await Survey.create({
      surveyId: data.surveyId || `TG-${Date.now()}`,
      executiveId: data.executiveId || "UNASSIGNED",
      response: data,
    });

    res.status(201).json({
      success: true,
      message: "Survey submitted successfully",
      surveyId: survey.surveyId,
    });
  } catch (error) {
    console.error("Survey submission error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to save survey",
    });
  }
});

module.exports = router;