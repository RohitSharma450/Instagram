const express = require("express");
const router = express.Router();
const { storage } = require("../middleware/cloudinary");
const multer = require("multer");
const upload = multer({ storage });
const isAuthentication = require("../middleware/isAuth");
const {
  addNewPost,
  getAllPosts,
  getUserPosts,
  likePost,
  commentOnPost,
  deletePost,
  bookmarkPost,
  postAllComments,
} = require("../controllers/posts.controller");

router.post("/add", upload.single("image"), isAuthentication, addNewPost);

router.get("/all-post", isAuthentication, getAllPosts);

router.get("/posts/user", isAuthentication, getUserPosts);

router.get("/like/:id", isAuthentication, likePost);

router.post("/comment/:id", isAuthentication, commentOnPost);

router.get("/all-comment/:id", isAuthentication, postAllComments);

router.delete("/delete-post/:id", isAuthentication, deletePost);

router.get("/bookmark/:id", isAuthentication, bookmarkPost);

module.exports = router;
