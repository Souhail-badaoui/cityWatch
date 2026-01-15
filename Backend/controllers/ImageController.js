import {Photo} from "../models/Photo.js";

export const imageController = {
  addImage: async (req, res) => {
    try {
      const image = await Photo.create({
        url: req.body.url,
        reportId: req.params.reportId
      });
      res.status(201).json(image);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getImagesByReport: async (req, res) => {
    try {
      const images = await Image.findAll({
        where: { reportId: req.params.reportId }
      });
      res.json(images);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};