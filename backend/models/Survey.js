const mongoose = require("mongoose");

const surveySchema = new mongoose.Schema(
  {
    surveyId: {
      type: String,
      required: true,
      index: true,
    },
    executiveId: {
      type: String,
      default: "UNASSIGNED",
    },
    response: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Survey", surveySchema);