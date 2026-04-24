import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";
import Role from "./Role.js";

const UserRole = sequelize.define(
  "UserRole",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }
  },
  { tableName: "user_roles" }
);

User.belongsToMany(Role, { through: UserRole, foreignKey: "userId" });
Role.belongsToMany(User, { through: UserRole, foreignKey: "roleId" });

export default UserRole;
