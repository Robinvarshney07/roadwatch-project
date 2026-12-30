require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const reportRoutes = require("./routes/reports");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use("/api/reports", reportRoutes);

app.get("/api/health", (_, res) => res.json({ ok: true, app: "RoadWatch AI" }));

const PORT = process.env.PORT || 3000;
mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/roadwatch_ai")
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`RoadWatch AI running at http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
