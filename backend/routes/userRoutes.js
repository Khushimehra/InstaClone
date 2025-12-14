const express = require("express");
const User = require("../models/User");
const Post = require("../models/Post");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// current user profile
router.get("/me", authMiddleware, async (req, res) => {
  try {
    console.log("REQ.USER:", req.user);

    const userId = req.user.userId || req.user.id;
    console.log("USER ID:", userId);

    if (!userId) {
      return res.status(401).json({ message: "Invalid token payload" });
    }

    const user = await User.findById(userId);
    console.log("USER DOC:", user);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const posts = await Post.find({ user: userId });
    console.log("POSTS:", posts.length);

    res.json({
      _id: user._id,
      username: user.username,
      followers: user.followers || [],
      following: user.following || [],
      posts,
    });
  } catch (error) {
    console.error("PROFILE ERROR:", error);
    res.status(500).json({ message: "Failed to load profile" });
  }
});

// follow
router.post("/follow/:id", authMiddleware, async (req, res) => {
  const userToFollowId = req.params.id;
  const currentUserId = req.user.id;

  const currentUser = await User.findById(currentUserId);
  const userToFollow = await User.findById(userToFollowId);

  if (!userToFollow) {
    return res.json({ message: "User not found" });
  }

  if (!currentUser.following.includes(userToFollowId)) {
    currentUser.following.push(userToFollowId);
    userToFollow.followers.push(currentUserId);

    await currentUser.save();
    await userToFollow.save();
  }

  res.json({ message: "User followed" });
});

// unfollow
router.post("/unfollow/:id", authMiddleware, async (req, res) => {
  const userToUnfollowId = req.params.id;
  const currentUserId = req.user.id;

  const currentUser = await User.findById(currentUserId);
  const userToUnfollow = await User.findById(userToUnfollowId);

  currentUser.following = currentUser.following.filter(
    (id) => id.toString() !== userToUnfollowId
  );

  userToUnfollow.followers = userToUnfollow.followers.filter(
    (id) => id.toString() !== currentUserId
  );

  await currentUser.save();
  await userToUnfollow.save();

  res.json({ message: "User unfollowed" });
});

module.exports = router;
