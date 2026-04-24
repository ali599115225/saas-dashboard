import Permission from "../../models/Permission.js";

export const getPermissions = async (req, res) => {
  try {
    const permissions = await Permission.findAll({
      order: [["id", "DESC"]],
    });
    res.json({ permissions });
  } catch (err) {
    console.error("Get permissions error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const createPermission = async (req, res) => {
  try {
    const { name, description } = req.body;

    const exists = await Permission.findOne({ where: { name } });
    if (exists)
      return res.status(400).json({ message: "Permission name already exists" });

    const permission = await Permission.create({ name, description });

    res.json({ message: "Permission created", permission });
  } catch (err) {
    console.error("Create permission error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const updatePermission = async (req, res) => {
  try {
    const { name, description } = req.body;

    const permission = await Permission.findByPk(req.params.id);
    if (!permission)
      return res.status(404).json({ message: "Permission not found" });

    if (name) permission.name = name;
    if (description !== undefined) permission.description = description;

    await permission.save();

    res.json({ message: "Permission updated", permission });
  } catch (err) {
    console.error("Update permission error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const deletePermission = async (req, res) => {
  try {
    const permission = await Permission.findByPk(req.params.id);
    if (!permission)
      return res.status(404).json({ message: "Permission not found" });

    await permission.destroy();

    res.json({ message: "Permission deleted" });
  } catch (err) {
    console.error("Delete permission error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
