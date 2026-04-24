import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";

const Log = sequelize.define(
  "Log",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    action: { type: DataTypes.STRING, allowNull: false },
    details: { type: DataTypes.TEXT, allowNull: true },
    ip: { type: DataTypes.STRING, allowNull: true },
    userAgent: { type: DataTypes.STRING, allowNull: true },
  },
  { tableName: "logs" }
);

Log.belongsTo(User, { foreignKey: "userId" });

export default Log;
