import { Report } from "../models/Report.js";
import { User } from "../models/User.js";
import { Category } from "../models/Category.js";
import { Image } from "../models/Image.js";
import { Comment } from "../models/Comment.js";

export const reportController = {
  createReport: async (req, res) => {
    try {
      const report = await Report.create(req.body);
      res.status(201).json(report);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getReports: async (req, res) => {
    try {
      const reports = await Report.findAll({
        include: [User, Category, Image, Comment]
      });
      res.json(reports);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getReportById: async (req, res) => {
    try {
      const report = await Report.findByPk(req.params.id, {
        include: [User, Category, Image, Comment]
      });
      if (!report) return res.status(404).json({ message: 'Report not found' });
      res.json(report);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  updateReportStatus: async (req, res) => {
    try {
      const report = await Report.findByPk(req.params.id);
      if (!report) return res.status(404).json({ message: 'Report not found' });

      report.status = req.body.status;
      await report.save();

      res.json(report);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  deleteReport: async (req, res) => {
    try {
      const report = await Report.findByPk(req.params.id);
      if (!report) return res.status(404).json({ message: 'Report not found' });

      await report.destroy();
      res.json({ message: 'Report deleted' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};
