
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const TeacherSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: [2, "Name must be at least 2 characters long."],
    maxlength: [50, "Name cannot exceed 50 characters."],
    match: [
      /^[\p{L}\p{M}]+(?:[ '-][\p{L}\p{M}]+)*$/u,
      "Name can contain only letters, spaces, hyphens and apostrophes."
    ]
  },

  classId: { type: String, default: undefined },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address."]
  },

  phoneNo: { type: String, default: undefined },

  password: {
    type: String,
    required: true,
    minlength: [8, "Password must be at least 8 characters long."],
    maxlength: [128, "Password cannot exceed 128 characters."]
  },

  location: {
    latitude: Number,
    longitude: Number,
    updatedAt: { type: Date, default: Date.now }
  },

  subjectsTaught: { type: [String], default: [] }
});

// Hash password before saving
TeacherSchema.pre("save", async function() {
  if (this.isModified("password")) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }
});

// Method to compare passwords
TeacherSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("Teacher", TeacherSchema);
