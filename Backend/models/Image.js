import { DataTypes } from "sequelize";
import {sequelize} from "../config/Database.js";
import Report from "./Report.js";

const Image = sequelize.define("Image", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  url: {
    type: DataTypes.STRING,
    allowNull: false,
  },
   reportId: { 
    type: DataTypes.INTEGER,
    references: {
      model: Report,
      key: 'id',
    }}},
);

export default Image;
