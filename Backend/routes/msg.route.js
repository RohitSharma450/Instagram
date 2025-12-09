const express = require("express");
const router = express.Router();
const isAuthentication = require("../middleware/isAuth");
const { sendMsg, getMsg } = require("../controllers/msg.controller");

router.post("/send-msg/:id", isAuthentication, sendMsg);

router.get("/get-msg/:id", isAuthentication, getMsg);

module.exports = router;
