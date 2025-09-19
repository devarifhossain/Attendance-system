// Student Attendance

// - user id
// - Create time / Date
const { model, Schema } = require("mongoose");

const studentAttendanceSchema = new Schema({
  createdAt: Date,
  user: {
    type: Schema.type.ObjectId,
    ref: AdminAttendance,
  },
});

const StudentAttendance = model("StudentAttendance", studentAttendanceSchema);

module.exports = StudentAttendance;
