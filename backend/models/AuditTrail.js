import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";

const AuditTrail = sequelize.define(
  "AuditTrail",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    tableName: { type: DataTypes.STRING, allowNull: false },
    recordId: { type: DataTypes.STRING, allowNull: false },
    action: { type: DataTypes.STRING, allowNull: false }, // create, update, delete
    before: { type: DataTypes.TEXT, allowNull: true },
    after: { type: DataTypes.TEXT, allowNull: true },
  },
  { tableName: "audit_trail" }
);

AuditTrail.belongsTo(User, { foreignKey: "userId" });

export default AuditTrail;
