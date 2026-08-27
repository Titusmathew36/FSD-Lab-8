const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"]
    },
    skillOffered: {
      type: String,
      required: [true, "Skill offered is required"],
      trim: true
    },
    skillWanted: {
      type: String,
      required: [true, "Skill wanted is required"],
      trim: true
    },
    category: {
      type: String,
      required: true,
      enum: ["Technology", "Design", "Music", "Language", "Business", "Other"]
    },
    experienceLevel: {
      type: String,
      required: true,
      enum: ["Beginner", "Intermediate", "Expert"]
    },
    availableFrom: {
      type: Date,
      required: [true, "Available-from date is required"]
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Skill", skillSchema);
