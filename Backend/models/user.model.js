const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    like: [
      {
        type: Number,
        default: 0,
      },
    ],
    password: {
      type: String,
      required: true,
    },
    profilePicture: {
      type: String,
      default:
        "https://tse1.mm.bing.net/th/id/OIP.-c4gZYSRCXrZpWzJyvICawHaHa?pid=Api&P=0&h=180",
    },
    bio: {
      type: String,
      default: "",
      maxlength: 150,
    },
    gender: {
      type: String,
      enum: ["male", "female", "other"],
    },
    bookmarks: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post",
      },
    ],
    followers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    following: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    posts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post",
      },
    ],
    stories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Story",
      },
    ],
  },
  { timestamps: true }
);

const User = new mongoose.model("User", userSchema);
module.exports = User;
