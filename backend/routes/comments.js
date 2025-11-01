import express from "express";
import auth from "../middleware/auth.js";
import Comment from "../models/Comment.js";
import Post from "../models/Post.js";

const router = express.Router();

// Add comment to a post (auth)
router.post("/:postId", auth, async (req, res) => {
  try {
    const { text } = req.body;
    const { postId } = req.params;
    if (!text) return res.status(400).json({ error: "Text required" });

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ error: "Post not found" });

    const comment = new Comment({ text, author: req.user.id, post: postId });
    await comment.save();
    await comment.populate("author", "name username");
    res.json(comment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Delete comment (author of comment or post author)
router.delete("/:id", auth, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id).populate("post");
    if (!comment) return res.status(404).json({ error: "Comment not found" });

    const post = await Post.findById(comment.post._id);
    const isCommentAuthor = comment.author.toString() === req.user.id;
    const isPostAuthor = post.author.toString() === req.user.id;
    if (!isCommentAuthor && !isPostAuthor) return res.status(403).json({ error: "Forbidden" });

    await comment.deleteOne();
    res.json({ message: "Comment deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
