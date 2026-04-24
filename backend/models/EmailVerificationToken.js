import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";

const EmailVerificationToken = sequelize.define(
  "EmailVerificationToken",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

    token: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    used: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    tableName: "email_verification_tokens",
  }
);

User.hasMany(EmailVerificationToken, { foreignKey: "userId" });
EmailVerificationToken.belongsTo(User, { foreignKey: "userId" });

export default EmailVerificationToken;
