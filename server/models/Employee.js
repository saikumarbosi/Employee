const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  gender: String,
  dob: Date,
  state: String,
  profileImage: String,
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model("Employee", employeeSchema);
