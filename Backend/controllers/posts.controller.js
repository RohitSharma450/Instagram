const Post = require("../models/post.model");
const User = require("../models/user.model");
const Comment = require("../models/comment.model");
const { getRecivedSocketId, io } = require("../socket/socket");

const addNewPost = async (req, res) => {
  try {
    let userId = req.user;
    let image = req.file.path;
    let { content } = req.body;

    if (!userId) {
      return res
        .status(401)
        .json({ message: "Unauthorized: No user ID found", success: false });
    }

    if (!image) {
      return res
        .status(400)
        .json({ message: "Image is required", success: false });
    }

    let post = new Post({
      content,
      image,
      author: userId,
    });
    await post.save();

    let user = await User.findById(userId);
    if (user) {
      user.posts.push(post._id);
      await user.save();
    }
    await post.populate({ path: "author", select: "-password" });
    let updatedProfileSocketId = getRecivedSocketId(userId);
    if (updatedProfileSocketId) {
      io.to(updatedProfileSocketId).emit("updateProfile", user);
    }
    return res
      .status(201)
      .json({ message: "New post added", post, success: true });
  } catch (error) {
    console.log("New Post Error", error);
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

const getAllPosts = async (req, res) => {
  try {
    let allPosts = await Post.find()
      .sort({ createdAt: -1 })
      .populate({ path: "author", select: "-password" })
      .populate({
        path: "comments",
        sort: { createdAt: -1 },
        populate: { path: "author", select: "-password" },
      });
    return res.status(200).json({ allPosts, success: true });
  } catch (error) {
    console.log("Get All Posts Error", error);
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

const getUserPosts = async (req, res) => {
  try {
    let userId = req.user;
    let posts = await Post.find({ author: userId })
      .sort({ createdAt: -1 })
      .populate({
        path: "author",
        select: "-password",
      })
      .populate({
        path: "comments",
        sort: { createdAt: -1 },
        populate: { path: "author", select: "-password" },
      });

    return res.status(200).json({ posts, success: true });
  } catch (error) {
    console.log("User All Posts Error", error);
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

const likePost = async (req, res) => {
  try {
    let userId = req.user;
    let postId = req.params.id;
    let post = await Post.findById(postId);

    if (!post) {
      return res
        .status(404)
        .json({ message: "Post not found", success: false });
    }

    let isLiked = post.likes.includes(userId);
    let user = await User.findById(userId);
    let updPost = post.author.toString();

    if (isLiked) {
      await Post.findByIdAndUpdate(
        postId,
        {
          $pull: { likes: userId },
        },
        { new: true }
      );

      if (updPost !== userId) {
        let notification = {
          type: "Dislike",
          message: "Dislike by user",
          userId: userId,
          userDetail: user,
          updPost,
        };

        let updateUser = getRecivedSocketId(updPost);
        io.to(updateUser).emit("updateLikes", notification);
      }

      return res.status(200).json({
        message: "Post Unliked",
        success: true,
        liked: false,
      });
    } else {
      await Post.findByIdAndUpdate(
        postId,
        {
          $push: { likes: userId },
        },
        { new: true }
      );

      if (updPost !== userId) {
        let notification = {
          type: "Like",
          message: "Dislike by user",
          userId: userId,
          userDetail: user,
          updPost,
        };

        let updateUser = getRecivedSocketId(updPost);
        io.to(updateUser).emit("updateLikes", notification);
      }

      return res.status(200).json({
        message: "Post Liked",
        success: true,
        liked: false,
      });
    }
  } catch (error) {
    console.log("Like Error", error);
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

const commentOnPost = async (req, res) => {
  try {
    const userId = req.user;
    const postId = req.params.id;
    const { text } = req.body;

    if (!text) {
      return res
        .status(400)
        .json({ message: "Text is required to comment.", success: false });
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res
        .status(404)
        .json({ message: "Post not found", success: false });
    }

    const comment = new Comment({
      text,
      author: userId,
      post: postId,
    });

    await comment.save();
    post.comments.push(comment._id);
    await post.save();
    await comment.populate({ path: "author", select: "-password" });

    return res
      .status(201)
      .json({ message: "Comment added", comment, success: true });
  } catch (error) {
    console.log("Comment Error", error);
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

const postAllComments = async (req, res) => {
  try {
    let postId = req.params.id;
    let allComments = await Comment.find({ post: postId })
      .sort({
        createdAt: -1,
      })
      .populate({ path: "author", select: "-password" });

    if (!allComments) {
      return res
        .status(404)
        .json({ message: "Comment not found", success: false });
    }
    return res.status(200).json({ allComments, success: true });
  } catch (error) {
    console.log("All Comment Error", error);
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

const deletePost = async (req, res) => {
  try {
    let userId = req.user;
    let postId = req.params.id;

    let post = await Post.findById(postId);
    if (!post) {
      return res
        .status(404)
        .json({ message: "Post not found", success: false });
    }

    if (post.author.toString() !== userId.toString()) {
      return res.status(403).json({
        message: "Forbidden: You cannot delete this post",
        success: false,
      });
    }

    await Post.findByIdAndDelete(postId);
    await Comment.deleteMany({ post: postId });
    await User.findByIdAndUpdate(userId, {
      $pull: { posts: postId },
    });

    return res.status(200).json({ message: "Post deleted", success: true });
  } catch (error) {
    console.log("Delete Post Error", error);
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

const bookmarkPost = async (req, res) => {
  try {
    let postId = req.params.id;
    let userId = req.user;

    let post = await Post.findById(postId);
    if (!post) {
      return res
        .status(404)
        .json({ message: "Post not found", success: false });
    }

    let user = await User.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ message: "User not found", success: false });
    }

    let isBookmarked = user.bookmarks.includes(postId);
    if (isBookmarked) {
      await User.findByIdAndUpdate(
        userId,
        { $pull: { bookmarks: postId } },
        { new: true }
      );
      return res
        .status(200)
        .json({ message: "Post removed from bookmarks", success: true });
    } else {
      await User.findByIdAndUpdate(
        userId,
        { $push: { bookmarks: postId } },
        { new: true }
      );
      return res
        .status(200)
        .json({ message: "Post added to bookmarks", success: true });
    }
  } catch (error) {
    console.log("bookMark Error", error);
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

module.exports = {
  addNewPost,
  getAllPosts,
  getUserPosts,
  likePost,
  commentOnPost,
  postAllComments,
  deletePost,
  bookmarkPost,
};
