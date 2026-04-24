import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";

const Session = sequelize.define(
  "Session",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

    refreshToken: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    userAgent: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    ip: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    isValid: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: "sessions",
  }
);

User.hasMany(Session, { foreignKey: "userId" });
Session.belongsTo(User, { foreignKey: "userId" });

export default Session;
