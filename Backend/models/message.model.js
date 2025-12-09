const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    reciverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      requires: true,
    },
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      requires: true,
    },
    message: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Msg = new mongoose.model("Msg", messageSchema);
module.exports = Msg;
