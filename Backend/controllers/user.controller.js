const User = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { getRecivedSocketId, io } = require("../socket/socket");

const userSignUp = async (req, res) => {
  try {
    let { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ message: "All fields are required", success: false });
    }

    let user = await User.findOne({ email });
    if (user) {
      return res
        .status(409)
        .json({ message: "User already exists", success: false });
    }

    let hashedPassword = await bcrypt.hash(password, 10);
    let newUser = await User({
      username,
      email,
      password: hashedPassword,
    });

    let token = jwt.sign({ id: newUser._id }, process.env.SUPERSECRETKEY, {
      expiresIn: "1d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
      sameSite: "strict",
    });

    await newUser.save();
    return res.status(200).json({
      message: "Welcome to Instagram",
      success: true,
      user: newUser,
    });
  } catch (error) {
    console.log("Server Error", error);
    return res
      .status(500)
      .json({ message: "Server is not working!", success: false });
  }
};

const userLogin = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "All fields are required", success: false });
    }

    let user = await User.findOne({ email });
    if (!user) {
      return res
        .status(404)
        .json({ message: "User not found", success: false });
    }

    let passCheck = await bcrypt.compare(password, user.password);
    if (!passCheck) {
      return res
        .status(401)
        .json({ message: "Invalid credentials", success: false });
    }

    let token = jwt.sign({ id: user._id }, process.env.SUPERSECRETKEY, {
      expiresIn: "1d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
      sameSite: "strict",
    });

    return res.status(200).json({
      message: "Login Successful",
      success: true,
      user,
    });
  } catch (error) {
    console.log("Server is not working", error);
    return res
      .status(500)
      .json({ message: "Server is not working!", success: false });
  }
};

const userLogout = (_, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({
      message: "Logout Successfuly",
      success: true,
    });
  } catch (err) {
    console.log("Server Error", err);
    res.status(500).json({ message: "Server is not working!", success: false });
  }
};

const getUserProfile = async (req, res) => {
  try {
    let userId = req.params.id;
    let user = await User.findById(userId)
      .populate({
        path: "posts",
        select: "-password",
      })
      .populate("bookmarks");

    if (!user) {
      return res
        .status(404)
        .send({ message: "User not found", success: false });
    }

    let updatedProfileSocketId = getRecivedSocketId(userId);
    if (updatedProfileSocketId) {
      io.to(updatedProfileSocketId).emit("updateProfile", user);
    }

    return res.status(200).json({ user, success: true });
  } catch (err) {
    console.log("Server Error", err);
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

const editProfile = async (req, res) => {
  try {
    const userId = req.user;
    const { bio, gender } = req.body;
    const profilePicture = req.file?.path;

    const updateData = {};
    if (bio) updateData.bio = bio;
    if (gender) updateData.gender = gender;
    if (profilePicture) updateData.profilePicture = profilePicture;

    if (Object.keys(updateData).length === 0) {
      return res
        .status(400)
        .json({ message: "No fields to update", success: false });
    }

    let user = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true }
    ).select("-password");

    if (!user) {
      return res
        .status(404)
        .json({ message: "User not found", success: false });
    }

    return res.status(200).json({ user, success: true });
  } catch (error) {
    console.log("Server Error", error);
    res.status(500).json({ message: "Server Error", success: false });
  }
};

const suggestedUsers = async (req, res) => {
  try {
    let userId = req.user;
    const user = await User.find({ _id: { $ne: userId } })
      .select("-password")
      .limit(10);
    return res.status(200).json({ user, success: true });
  } catch (err) {
    console.log("Server Error", err);
    res.status(500).json({ message: "Server Error", success: false });
  }
};

const followUnfollow = async (req, res) => {
  try {
    const followerId = req.user
    const followingId = req.params.id;

    if (followerId.toString() === followingId.toString()) {
      return res
        .status(409)
        .json({ message: "User can't follow yourself!", success: false });
    }

    const user = await User.findById(followerId);
    const target = await User.findById(followingId);

    if (!user || !target) {
      return res
        .status(404)
        .json({ message: "User not found!", success: false });
    }

    const isFollowing = user.following.includes(followingId);

    if (isFollowing) {
      await Promise.all([
        User.updateOne({ _id: followerId }, { $pull: { following: followingId } }),
        User.updateOne({ _id: followingId }, { $pull: { followers: followerId } }),
      ]);

      const updatedTarget = await User.findById(followingId)
        .populate("followers", "username profilePicture")
        .populate("following", "username profilePicture");

      io.emit("profileUpdated", updatedTarget);

      return res.status(200).json({
        message: "Unfollowed Account",
        success: true,
      });
    } else {
      await Promise.all([
        User.updateOne({ _id: followerId }, { $push: { following: followingId } }),
        User.updateOne({ _id: followingId }, { $push: { followers: followerId } }),
      ]);

      const updatedTarget = await User.findById(followingId)
        .populate("followers", "username profilePicture")
        .populate("following", "username profilePicture");

      io.emit("profileUpdated", updatedTarget);

      return res.status(200).json({
        message: "Followed Account",
        success: true,
      });
    }
  } catch (error) {
    console.log("Follow/Unfollow Error:", error);
    return res
      .status(500)
      .json({ message: "Server is not working!", success: false });
  }
};

module.exports = {
  userSignUp,
  userLogin,
  userLogout,
  getUserProfile,
  editProfile,
  suggestedUsers,
  followUnfollow,
};
