const express = require("express");
const app = express();

const attendanceRoutes = require("./routes/attendance");

app.use("/attendance", attendanceRoutes);

app.get("/", (req, res) => {
  res.send("AcadPulse Server Running");
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
