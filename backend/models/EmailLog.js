import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const EmailLog = sequelize.define(
  "EmailLog",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    to: { type: DataTypes.STRING, allowNull: false },
    subject: { type: DataTypes.STRING, allowNull: false },
    status: { type: DataTypes.STRING, allowNull: false }, // sent / failed
    error: { type: DataTypes.TEXT, allowNull: true },
  },
  { tableName: "email_logs" }
);

export default EmailLog;
