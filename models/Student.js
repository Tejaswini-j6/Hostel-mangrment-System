const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  roomNumber: {
    type: Number,
    required: true
  },
  department: {
    type: String
  },
  year: {
    type: Number
  },
  feesPaid: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model("Student", studentSchema);