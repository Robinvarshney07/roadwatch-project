const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
  complaintId: { type: String, unique: true, index: true },
  roadName: { type: String, required: true, trim: true },
  city: { type: String, required: true, trim: true },
  category: { type: String, enum: ["Pothole", "Crack", "Waterlogging", "Surface damage", "Other"], default: "Pothole" },
  severity: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
  description: { type: String, default: "" },
  reporter: { type: String, default: "Guest" },
  status: { type: String, enum: ["Open", "Under Review", "Repair Assigned", "Repaired"], default: "Open" },
  latitude: Number,
  longitude: Number,
  milestones: [{ title: String, date: { type: Date, default: Date.now }, note: String }]
}, { timestamps: true });

reportSchema.pre("save", function(next) {
  if (!this.complaintId) this.complaintId = "RW-" + Date.now().toString().slice(-8);
  next();
});
module.exports = mongoose.model("Report", reportSchema);
