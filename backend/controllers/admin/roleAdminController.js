import Role from "../../models/Role.js";
import Permission from "../../models/Permission.js";

export const getRoles = async (req, res) => {
  try {
    const roles = await Role.findAll({
      include: [
        {
          model: Permission,
          attributes: ["id", "name"],
          through: { attributes: [] },
        },
      ],
      order: [["id", "DESC"]],
    });

    res.json({ roles });
  } catch (err) {
    console.error("Get roles error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const createRole = async (req, res) => {
  try {
    const { name, description, permissionIds } = req.body;

    const exists = await Role.findOne({ where: { name } });
    if (exists) return res.status(400).json({ message: "Role name already exists" });

    const role = await Role.create({ name, description });

    if (Array.isArray(permissionIds) && permissionIds.length > 0) {
      const permissions = await Permission.findAll({
        where: { id: permissionIds },
      });
      await role.setPermissions(permissions);
    }

    const fullRole = await Role.findByPk(role.id, {
      include: [{ model: Permission, attributes: ["id", "name"], through: { attributes: [] } }],
    });

    res.json({ message: "Role created", role: fullRole });
  } catch (err) {
    console.error("Create role error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateRole = async (req, res) => {
  try {
    const { name, description, permissionIds } = req.body;

    const role = await Role.findByPk(req.params.id);
    if (!role) return res.status(404).json({ message: "Role not found" });

    if (name) role.name = name;
    if (description !== undefined) role.description = description;

    await role.save();

    if (Array.isArray(permissionIds)) {
      const permissions = await Permission.findAll({
        where: { id: permissionIds },
      });
      await role.setPermissions(permissions);
    }

    const fullRole = await Role.findByPk(role.id, {
      include: [{ model: Permission, attributes: ["id", "name"], through: { attributes: [] } }],
    });

    res.json({ message: "Role updated", role: fullRole });
  } catch (err) {
    console.error("Update role error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteRole = async (req, res) => {
  try {
    const role = await Role.findByPk(req.params.id);
    if (!role) return res.status(404).json({ message: "Role not found" });

    await role.setPermissions([]);
    await role.destroy();

    res.json({ message: "Role deleted" });
  } catch (err) {
    console.error("Delete role error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
