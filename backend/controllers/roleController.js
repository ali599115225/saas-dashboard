import Role from "../models/Role.js";
import User from "../models/User.js";
import { Op } from "sequelize";

export const getRoles = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;

    const where = {};

    if (search) {
      where.name = { [Op.like]: `%${search}%` };
    }

    const offset = (page - 1) * limit;

    const { rows, count } = await Role.findAndCountAll({
      where,
      limit: Number(limit),
      offset: Number(offset),
      order: [["createdAt", "DESC"]],
      include: [
        {
          model: User,
          attributes: ["id"],
        },
      ],
    });

    const data = rows.map((r) => ({
      id: r.id,
      name: r.name,
      description: r.description,
      usersCount: r.Users?.length || 0,
      createdAt: r.createdAt,
    }));

    res.json({
      success: true,
      data,
      meta: {
        total: count,
        page: Number(page),
        pages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error("getRoles error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const createRole = async (req, res) => {
  try {
    const { name, description } = req.body;

    const exists = await Role.findOne({ where: { name } });
    if (exists) {
      return res.json({ success: false, message: "Role already exists" });
    }

    const role = await Role.create({ name, description });

    res.json({ success: true, data: role });
  } catch (error) {
    console.error("createRole error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const updateRole = async (req, res) => {
  try {
    const { name, description } = req.body;
    const { id } = req.params;

    const role = await Role.findByPk(id);
    if (!role) return res.json({ success: false, message: "Role not found" });

    role.name = name;
    role.description = description;

    await role.save();

    res.json({ success: true, data: role });
  } catch (error) {
    console.error("updateRole error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const deleteRole = async (req, res) => {
  try {
    const { id } = req.params;

    await Role.destroy({ where: { id } });

    res.json({ success: true, message: "Role deleted" });
  } catch (error) {
    console.error("deleteRole error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
