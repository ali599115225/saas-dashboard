import Log from "../models/Log.js";
import User from "../models/User.js";
import { Op } from "sequelize";

export const getLogs = async (req, res) => {
  try {
    const { page = 1, limit = 20, search = "", action = "" } = req.query;

    const where = {};

    if (search) {
      where.details = { [Op.like]: `%${search}%` };
    }

    if (action) {
      where.action = action;
    }

    const offset = (page - 1) * limit;

    const { rows, count } = await Log.findAndCountAll({
      where,
      limit: Number(limit),
      offset: Number(offset),
      order: [["createdAt", "DESC"]],
      include: [
        {
          model: User,
          attributes: ["id", "name", "email"],
        },
      ],
    });

    const data = rows.map((l) => ({
      id: l.id,
      action: l.action,
      details: l.details,
      ip: l.ip,
      userAgent: l.userAgent,
      user: l.User,
      createdAt: l.createdAt,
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
    console.error("getLogs error:", error);
    res.status(500).json({ success: false });
  }
};
