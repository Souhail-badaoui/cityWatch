import { Notification } from "../models/Nortification.js";


export const notificationController = {
  createNotification: async (req, res) => {
    try {
      const notification = await Notification.create(req.body);
      res.status(201).json(notification);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getUserNotifications: async (req, res) => {
    try {
      const notifications = await Notification.findAll({
        where: { userId: req.params.userId }
      });
      res.json(notifications);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};
