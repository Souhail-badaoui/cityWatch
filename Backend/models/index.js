import {sequelize} from "../config/Database.js";
import User from "./User.js";
import Report from "./Report.js";
import Category from "./Category.js";
import Comment from "./Comment.js";
import Notification from "./Notification.js";
import Image from "./Image.js";

/* Relations */

// User
User.hasMany(Report);
Report.belongsTo(User);

// Category
Category.hasMany(Report);
Report.belongsTo(Category);

// Report
Report.hasMany(Comment);
Comment.belongsTo(Report);

Report.hasMany(Image);
Image.belongsTo(Report);

// Comment
User.hasMany(Comment);
Comment.belongsTo(User);

// Notification
User.hasMany(Notification);
Notification.belongsTo(User);

export {
  sequelize,
  User,
  Report,
  Category,
  Comment,
  Notification,
  Image,
};
