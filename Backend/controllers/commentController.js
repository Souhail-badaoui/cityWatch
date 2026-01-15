import { Comment } from "../models/Comment.js";


export const commentController = {
  addComment: async (req, res) => {
    try {
      const comment = await Comment.create({
        content: req.body.content,
        userId: req.body.userId,
        reportId: req.params.reportId
      });
      res.status(201).json(comment);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getCommentsByReport: async (req, res) => {
    try {
      const comments = await Comment.findAll({
        where: { reportId: req.params.reportId }
      });
      res.json(comments);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};
