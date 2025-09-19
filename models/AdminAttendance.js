// Admin Attendance

// - created at  DateTime
// - status []
// - time limit

const { model, Schema } = require("mongoose");

const adminAttendanceSchema = new Schema({
  timeLimit: number,
  status: String,
  createdAt: Date,
});

const AdminAttendance = model("AdminAttendance", adminAttendanceSchema);

module.exports = AdminAttendance;
