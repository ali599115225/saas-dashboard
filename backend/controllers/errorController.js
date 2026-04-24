import ErrorLog from "../models/ErrorLog.js";
import User from "../models/User.js";

export const getErrors = async (req, res) => {
  try {
    const items = await ErrorLog.findAll({
      order: [["createdAt", "DESC"]],
      include: [{ model: User, attributes: ["id", "name", "email"] }],
    });

    const data = items.map((e) => ({
      id: e.id,
      message: e.message,
      stack: e.stack,
      route: e.route,
      method: e.method,
      body: e.body,
      query: e.query,
      params: e.params,
      ip: e.ip,
      userAgent: e.userAgent,
      user: e.User,
      createdAt: e.createdAt,
    }));

    res.json({ success: true, data });
  } catch (error) {
    console.error("getErrors error:", error);
    res.status(500).json({ success: false });
  }
};
