const express = require("express");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

//FOLLOW USER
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

// UNFOLLOW USER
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
