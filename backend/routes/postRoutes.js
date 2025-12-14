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

module.exports = router;
