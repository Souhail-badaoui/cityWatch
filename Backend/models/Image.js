import { DataTypes } from "sequelize";
import {sequelize} from "../config/Database.js";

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
});

export default Image;
