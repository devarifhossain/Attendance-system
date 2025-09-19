// User

// - Name
// - email
// - pass
// - Roles [Admin,student,supa admin, infocheker]
// - acc. status

const { Schema, model } = require("mongoose");

const userSchema = new Schema({
  name: {
    type: String,
    minlength: 3,
    maxlength: 10,
    required: true,
  },
  email: {
    type: String,
    minlength: 3,
    maxlength: 20,
    required: true,
    validate: {
      validator: function (v) {
        return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(v);
      },
      message: (props) => `invalid email: ${props.value}`,
    },
  },
  password: {
    type: String,
    minlength: [3, "password is too short"],
    required: true,
  },
  role: {
    type: [String],
    required: true,
    default: ["STUDENT"],
  },
  accStatus: {
    type: String,
    required: true,
    enum: ["PENDING", "ACTIVE", "REJECTED"],
    default: "PENDING",
  },
});
const User = model("User", userSchema);

module.exports = User;
