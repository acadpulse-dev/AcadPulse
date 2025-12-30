const express = require("express");
const multer = require("multer");
const XLSX = require("xlsx");

const router = express.Router();   // 🔴 MOST IMPORTANT LINE

const upload = multer({ dest: "uploads/" });

router.get("/", (req, res) => {
  res.json({ message: "Attendance module ready" });
});

router.post("/upload", upload.single("file"), (req, res) => {
  const workbook = XLSX.readFile(req.file.path);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });

  const data = [];

  // FY / SY format: actual student rows start after headers
  for (let i = 7; i < rows.length; i++) {
    const row = rows[i];

    const rollNo = row[1];   // Column B
    const ern = row[2];      // Column C
    const name = row[3];     // Column D

    if (!rollNo || !name) continue;

    let present = 0;
    for (let d = 4; d <= 34; d++) { // Columns E → AI (1–31)
      const val = row[d];
      if (val === "P" || val === 1) present++;
    }

    data.push({
      class: req.query.class || "FY",
      rollNo,
      ern,
      name,
      present,
      totalLectures: 31,
      percentage: ((present / 31) * 100).toFixed(2)
    });
  }

  res.json({ success: true, data });
});

module.exports = router;
