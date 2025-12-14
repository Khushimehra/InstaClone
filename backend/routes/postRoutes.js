const express = require("express");
const Post = require("../models/Post");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// create post
router.post("/create", authMiddleware, async (req, res) => {
  const { imageUrl, caption } = req.body;

  if (!imageUrl || !caption) {
    return res.status(400).json({
      message: "Image URL and caption are required",
    });
  }

  const post = new Post({
    imageUrl,
    caption,
    user: req.user.userId,
  });

  await post.save();
  res.json({ message: "Post created successfully" });
});

// like / unlike post
router.post("/like/:id", authMiddleware, async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.userId;

  const post = await Post.findById(postId);

  if (!post) {
    return res.json({ message: "Post not found" });
  }

  if (post.likes.includes(userId)) {
    post.likes = post.likes.filter((id) => id.toString() !== userId);
    await post.save();
    return res.json(post);
  } else {
    post.likes.push(userId);
    await post.save();
    return res.json(post);
  }
});

// add comment
router.post("/comment/:id", authMiddleware, async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.userId;
  const { text } = req.body;

  const post = await Post.findById(postId);

  if (!post) {
    return res.json({ message: "Post not found" });
  }

  post.comments.push({
    user: userId,
    text,
  });

  await post.save();
  res.json(post);
});

// feed
router.get("/feed", authMiddleware, async (req, res) => {
  try {
    const currentUserId = req.user.userId;

    const currentUser = await User.findById(currentUserId);

    if (!currentUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const posts = await Post.find({
      user: { $in: [...currentUser.following, currentUserId] },
    })
      .populate("user", "username")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    console.error("FEED ERROR:", error);
    res.status(500).json({ message: "Failed to load feed" });
  }
});

module.exports = router;
