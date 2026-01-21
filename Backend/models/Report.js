  import { DataTypes } from "sequelize";
  import {sequelize} from "../config/Database.js";

  const Report = sequelize.define("Report", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
    },
    location: {
      type: DataTypes.STRING,
    },
    status: {
      type: DataTypes.ENUM("pending", "in_progress", "resolved", "rejected"),
      defaultValue: "pending",
    },
  });

  export default Report;
