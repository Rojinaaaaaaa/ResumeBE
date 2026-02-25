const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    first_name: {
      type: String,
      required: [true, "Please provide a first name"],
      trim: true,
      maxlength: [50, "First name cannot exceed 50 characters"],
    },
    last_name: {
      type: String,
      required: [true, "Please provide a last name"],
      trim: true,
      maxlength: [50, "Last name cannot exceed 50 characters"],
    },
    email: {
      type: String,
      required: [true, "Please provide an email"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please provide a valid email",
      ],
    },
    phone_number: {
      type: String,
      required: [true, "Please provide a phone number"],
      trim: true,
      match: [
        /^\d{10}$/,
        "Please provide a valid phone number",
      ],
    },
    address: {
      type: String,
      required: [true, "Please provide an address"],
      trim: true,
      maxlength: [100, "Address cannot exceed 100 characters"],
    },
    github_url: {
      type: String,
      required: [true, "Please provide a github url"],
      trim: true,
    },
    linkedin_url: {
      type: String,
      required: [true, "Please provide a linkedin url"],
      trim: true,
    },
    about_me_description: {
      type: String,
      required: [true, "Please provide an about me description"],
      trim: true,
      maxlength: [1000, "About me description cannot exceed 1000 characters"],
    },
    education: {
      type: [Object],
      required: [true, "Please provide education details"],
    },
    skills: {
      type: [String],
      required: [true, "Please provide skills"],
    },
    experience: {
      type: [Object],
      required: [true, "Please provide experience details"],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);
