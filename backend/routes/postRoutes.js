const express = require("express");
const Post = require("../models/Post");
const authMiddleware = require("../middleware/authMiddleware");
const User = require("../models/User");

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
    user: req.user.id,
  });

  await post.save();

  res.json({ message: "Post created successfully" });
});

// like and unlike post
router.post("/like/:id", authMiddleware, async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;

  const post = await Post.findById(postId);

  if (!post) {
    return res.json({ message: "Post not found" });
  }

  if (post.likes.includes(userId)) {
    // unlike
    post.likes = post.likes.filter((id) => id.toString() !== userId);
    await post.save();
    return res.json({ message: "Post unliked" });
  } else {
    // like
    post.likes.push(userId);
    await post.save();
    return res.json({ message: "Post liked" });
  }
});

// add comment
router.post("/comment/:id", authMiddleware, async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;
  const { text } = req.body;

  const post = await Post.findById(postId);

  if (!post) {
    return res.json({ message: "Post not found" });
  }

  post.comments.push({
    user: userId,
    text: text,
  });

  await post.save();

  res.json({ message: "Comment added" });
});

// feed
router.get("/feed", authMiddleware, async (req, res) => {
  const currentUserId = req.user.id;

  // find logged-in user
  const currentUser = await User.findById(currentUserId);

  // get posts from users the current user follows
  const posts = await Post.find({
    user: { $in: currentUser.following },
  });

  res.json(posts);
});

module.exports = router;
