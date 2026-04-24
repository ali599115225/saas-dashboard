import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Permission = sequelize.define(
  "Permission",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, unique: true, allowNull: false },
    description: { type: DataTypes.STRING }
  },
  { tableName: "permissions" }
);

export default Permission;
