const router = require("express").Router();
const Report = require("../models/Report");

router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.status && req.query.status !== "All") filter.status = req.query.status;
    if (req.query.q) filter.$or = [
      { complaintId: new RegExp(req.query.q, "i") },
      { roadName: new RegExp(req.query.q, "i") },
      { city: new RegExp(req.query.q, "i") }
    ];
    res.json(await Report.find(filter).sort({ createdAt: -1 }));
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.get("/stats", async (_, res) => {
  try {
    const [total, open, review, assigned, repaired, recurring] = await Promise.all([
      Report.countDocuments(), Report.countDocuments({status:"Open"}),
      Report.countDocuments({status:"Under Review"}), Report.countDocuments({status:"Repair Assigned"}),
      Report.countDocuments({status:"Repaired"}),
      Report.aggregate([{ $group: {_id:"$roadName", n:{$sum:1}} }, {$match:{n:{$gt:1}}}, {$count:"count"}])
    ]);
    res.json({ total, open, review, assigned, repaired, recurring: recurring[0]?.count || 0 });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.post("/", async (req, res) => {
  try {
    const { roadName, city, category, severity, description, reporter, latitude, longitude } = req.body;
    if (!roadName || !city) return res.status(400).json({ message: "Road name and city are required." });
    const report = await Report.create({
      roadName, city, category, severity, description, reporter, latitude, longitude,
      milestones: [{ title: "Complaint submitted", note: "Report received by RoadWatch AI." }]
    });
    res.status(201).json(report);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

router.get("/:id", async (req, res) => {
  try {
    const report = await Report.findOne({ complaintId: req.params.id });
    if (!report) return res.status(404).json({ message: "Complaint not found." });
    res.json(report);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.patch("/:id/status", async (req, res) => {
  try {
    const allowed = ["Open", "Under Review", "Repair Assigned", "Repaired"];
    if (!allowed.includes(req.body.status)) return res.status(400).json({message:"Invalid status"});
    const report = await Report.findOne({ complaintId: req.params.id });
    if (!report) return res.status(404).json({message:"Complaint not found"});
    report.status = req.body.status;
    report.milestones.push({ title: req.body.status, note: req.body.note || "Status updated." });
    await report.save();
    res.json(report);
  } catch (e) { res.status(500).json({message:e.message}); }
});

module.exports = router;
