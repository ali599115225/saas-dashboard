import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";

const ErrorLog = sequelize.define(
  "ErrorLog",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    message: { type: DataTypes.TEXT, allowNull: false },
    stack: { type: DataTypes.TEXT, allowNull: true },
    route: { type: DataTypes.STRING, allowNull: true },
    method: { type: DataTypes.STRING, allowNull: true },
    body: { type: DataTypes.TEXT, allowNull: true },
    query: { type: DataTypes.TEXT, allowNull: true },
    params: { type: DataTypes.TEXT, allowNull: true },
    ip: { type: DataTypes.STRING, allowNull: true },
    userAgent: { type: DataTypes.STRING, allowNull: true },
  },
  { tableName: "error_logs" }
);

ErrorLog.belongsTo(User, { foreignKey: "userId" });

export default ErrorLog;
