const express = require("express");
const Post = require("../models/Post");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// CREATE POST
router.post("/create", authMiddleware, async (req, res) => {
  const { imageUrl, caption } = req.body;

  const newPost = new Post({
    imageUrl,
    caption,
    user: req.user.id,
  });

  await newPost.save();

  res.json({ message: "Post created successfully" });
});

// LIKE and UNLIKE POST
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

// ADD COMMENT TO POST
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

module.exports = router;
