const Conversation = require("../models/conversation.model");
const Msg = require("../models/message.model");
const { getRecivedSocketId, io } = require("../socket/socket");

const sendMsg = async (req, res) => {
  try {
    const reciverId = req.params.id;
    const senderId = req.user;
    const { message } = req.body;

    let conversation = await Conversation.findOne({
      participants: { $all: [reciverId, senderId] },
    });

    if (!conversation) {
      return res
        .status(202)
        .json({ message: "No coversation yet.", success: true });
    }

    const newMsg = await Msg.create({
      reciverId,
      senderId,
      message,
    });

    conversation.messages.push(newMsg._id);
    await Promise.all([newMsg.save(), conversation.save()]);

    const recived = getRecivedSocketId(reciverId);
    if (recived) {
      io.to(recived).emit("newMsg", newMsg);
    }

    return res.status(200).json({ success: true, messages: newMsg });
  } catch (error) {
    console.log("Sending msg error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Server is not working" });
  }
};

const getMsg = async (req, res) => {
  try {
    let reciverId = req.params.id;
    let senderId = req.user;

    const conversation = await Conversation.findOne({
      participants: { $all: [reciverId, senderId] },
    }).populate("messages");

    if (!conversation) {
      return res
        .status(202)
        .json({ message: "No coversation yet.", success: true });
    }

    return res
      .status(200)
      .json({ message: conversation.messages, success: true });
  } catch (error) {
    console.log("Get msg error : ", error);
    return res
      .status(500)
      .json({ success: false, message: "Server is not working" });
  }
};

module.exports = { sendMsg, getMsg };
