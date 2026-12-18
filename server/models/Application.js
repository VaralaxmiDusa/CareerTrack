import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true, maxlength: 100 },
    role: { type: String, required: true, trim: true, maxlength: 100 },
    status: {
      type: String,
      enum: ["Applied", "Interview", "Assessment", "Selected", "Rejected"],
      default: "Applied"
    },
    location: { type: String, trim: true, maxlength: 100, default: "" },
    jobType: {
      type: String,
      enum: ["Full-time", "Internship", "Part-time", "Contract"],
      default: "Full-time"
    },
    package: { type: String, trim: true, maxlength: 60, default: "" },
    appliedDate: { type: Date, default: Date.now },
    notes: { type: String, trim: true, maxlength: 1000, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("Application", applicationSchema);
