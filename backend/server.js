const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// API endpoint for attendance calculation
app.post('/api/calculate', (req, res) => {
  const { totalClasses, classesAttended, remainingClasses } = req.body;

  // Convert inputs to numbers
  const total = Number(totalClasses);
  const attended = Number(classesAttended);
  const remaining = Number(remainingClasses);

  // Validation Rules
  // 1. Inputs must be numbers
  if (isNaN(total) || isNaN(attended) || isNaN(remaining)) {
    return res.status(400).json({
      error: "All inputs must be valid numbers."
    });
  }

  // 2. Total Classes Held must be greater than 0
  if (total <= 0) {
    return res.status(400).json({
      error: "Total classes held must be greater than 0."
    });
  }

  // 3. Classes Attended cannot be negative
  if (attended < 0) {
    return res.status(400).json({
      error: "Classes attended cannot be negative."
    });
  }

  // 4. Remaining Classes cannot be negative
  if (remaining < 0) {
    return res.status(400).json({
      error: "Remaining classes cannot be negative."
    });
  }

  // 5. Classes Attended cannot exceed Total Classes Held
  if (attended > total) {
    return res.status(400).json({
      error: "Classes attended cannot exceed total classes held."
    });
  }

  // Attendance Calculation Logic
  // Attendance Percentage = (Classes Attended / Total Classes Held) * 100
  const currentAttendance = Number(((attended / total) * 100).toFixed(2));

  // Attendance Status Logic
  const hasShortage = currentAttendance < 75;
  const statusMessage = hasShortage
    ? "Attendance Shortage! Maintain at least 75% attendance."
    : "Great! Attendance requirement achieved.";
  const statusType = hasShortage ? "warning" : "success";

  // Additional Classes Required Logic
  // When attendance is below 75%, calculate the number of consecutive classes required to reach 75%.
  // X = ceil((0.75 * Total - Attended) / 0.25)
  let additionalClassesRequired = 0;
  if (hasShortage) {
    additionalClassesRequired = Math.max(0, Math.ceil((0.75 * total - attended) / 0.25));
  }

  // Future Attendance Prediction Logic
  // Predicted Attendance % = ((Classes Attended + Remaining Classes) / (Total Classes Held + Remaining Classes)) * 100
  const predictedAttendance = Number(
    (((attended + remaining) / (total + remaining)) * 100).toFixed(2)
  );

  // Eligibility Prediction
  const canReachThreshold = predictedAttendance >= 75;
  const eligibilityMessage = canReachThreshold
    ? "Good News! You can still maintain the required attendance."
    : "Even if you attend all remaining classes, you may not reach 75% attendance.";

  return res.json({
    totalClasses: total,
    classesAttended: attended,
    remainingClasses: remaining,
    currentAttendance,
    predictedAttendance,
    statusType,
    statusMessage,
    additionalClassesRequired,
    eligibilityMessage,
    canReachThreshold,
    triggerConfetti: currentAttendance >= 90
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date() });
});

app.listen(PORT, () => {
  console.log(`Smart Attendance Guardian Server is running on port ${PORT}`);
});
