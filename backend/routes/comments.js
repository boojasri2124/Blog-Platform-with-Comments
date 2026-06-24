const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');
const auth = require('../middleware/auth');

// 1. Create a Comment on a Post (Protected)
router.post('/:postId', auth, async (req, res) => {
  try {
    const { content } = req.body;
    const newComment = new Comment({
      content,
      post: req.params.postId,
      author: req.user.id
    });
    const savedComment = await newComment.save();
    res.status(201).json(savedComment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Get All Comments for a Specific Post (Public)
router.get('/:postId', async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate('author', 'username')
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;