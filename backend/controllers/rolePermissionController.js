import RolePermission from "../models/RolePermission.js";

// جلب صلاحيات الدور
export const getRolePermissions = async (req, res) => {
  try {
    const roleId = req.params.id;

    const permissions = await RolePermission.findAll({
      where: { role_id: roleId },
      attributes: ["permission_id"]
    });

    res.json(permissions.map(p => p.permission_id));
 } catch (error) {
  console.error(error);
  res.status(500).json({ success: false, message: "Server error" });
}

};

// تحديث صلاحيات الدور
export const updateRolePermissions = async (req, res) => {
  try {
    const roleId = req.params.id;
    const { permissions } = req.body;

    // حذف القديم
    await RolePermission.destroy({ where: { role_id: roleId } });

    // إضافة الجديد
    const newRecords = permissions.map(pid => ({
      role_id: roleId,
      permission_id: pid,
    }));

    await RolePermission.bulkCreate(newRecords);

    res.json({ message: "Permissions updated successfully" });
} catch (error) {
  console.error(error);
  res.status(500).json({ success: false, message: "Server error" });
}

};
