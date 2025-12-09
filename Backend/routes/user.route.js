const express = require("express");
const router = express.Router();
const { storage } = require("../middleware/cloudinary");
const multer = require("multer");
const upload = multer({ storage });
const isAuthentication = require("../middleware/isAuth");
const {
  userSignUp,
  userLogin,
  userLogout,
  getUserProfile,
  editProfile,
  suggestedUsers,
  followUnfollow,
} = require("../controllers/user.controller");

router.post("/register", userSignUp);

router.post("/login", userLogin);

router.get("/logout", isAuthentication, userLogout);

router.get("/user-profile/:id", isAuthentication, getUserProfile);

router.put(
  "/edit-profile",
  upload.single("profilePicture"),
  isAuthentication,
  editProfile
);

router.get("/suggested-users", isAuthentication, suggestedUsers);

router.post("/follow-unfollow/:id", isAuthentication, followUnfollow);

module.exports = router;
