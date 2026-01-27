import  Report  from "../models/Report.js";
import  User  from "../models/User.js";
import Category  from "../models/Category.js";
import  Image  from "../models/Image.js";
import  Comment  from "../models/Comment.js";
import 'dotenv/config';

export const reportController = {
  createReport: async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'Image is required' });
    } 
  
    const report = await Report.create({
      description: req.body.description,
      category: req.body.categoryId,
      address: req.body.address,
      latitude: req.body.latitude,
      longitude: req.body.longitude,
      userId: req.user.id,
      status: "pending",
      });
     const imageUrl = `${process.env.BASE_URL}/uploads/reports/${req.file.filename}`;
      const image = await Image.create({
       url: imageUrl,
      reportId: report.id,
      }); 
      res.status(201).json({ message: 'Report created successfully', report, image });
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: error.message });
    }
  },

  getReports: async (req, res) => {
    try {
      const reports = await Report.findAll({
        include: [User, Category, Comment , {   model: Image, attributes: ["id","url"],}]});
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

  updateReport: async (req, res) => {
    try {
      const report = await Report.findByPk(req.params.id);
      if (!report) return res.status(404).json({ message: 'Report not found' });
        if (report.userId !== req.user.id) {
      return res.status(403).json({
        message: 'You are not allowed to modify this report'
      });
    }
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
          if (report.userId !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({
        message: 'You are not allowed to modify this report'
      });
    }
      await report.destroy();
      res.json({ message: 'Report deleted' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};
