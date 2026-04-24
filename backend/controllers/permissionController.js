import Permission from "../models/Permission.js";
import Role from "../models/Role.js";
import { permissionGroups } from "../config/permissionGroups.js";

export const getAllPermissions = async (req, res) => {
  try {
    res.json({
      success: true,
      data: permissionGroups,
    });
  } catch (error) {
    console.error("getAllPermissions error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


export const getRolePermissions = async (req, res) => {
  try {
    const { roleId } = req.params;

    const role = await Role.findByPk(roleId, {
      include: [{ model: Permission }],
    });

    if (!role) return res.json({ success: false, message: "Role not found" });

    res.json({
      success: true,
      data: role.Permissions.map((p) => p.id),
    });
  } catch (error) {
    console.error("getRolePermissions error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const updateRolePermissions = async (req, res) => {
  try {
    const { roleId } = req.params;
    const { permissions } = req.body;

    const role = await Role.findByPk(roleId);
    if (!role) return res.json({ success: false, message: "Role not found" });

    await role.setPermissions(permissions);

    res.json({ success: true, message: "Permissions updated" });
  } catch (error) {
    console.error("updateRolePermissions error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
