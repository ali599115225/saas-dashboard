import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Role from "./Role.js";
import Permission from "./Permission.js";

const RolePermission = sequelize.define(
  "RolePermission",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }
  },
  { tableName: "role_permissions" }
);

Role.belongsToMany(Permission, {
  through: RolePermission,
  foreignKey: "roleId"
});

Permission.belongsToMany(Role, {
  through: RolePermission,
  foreignKey: "permissionId"
});

export default RolePermission;
