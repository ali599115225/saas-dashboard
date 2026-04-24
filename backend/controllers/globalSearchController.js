// backend/controllers/globalSearchController.js
import User from "../models/User.js";
import Log from "../models/Log.js";
import Session from "../models/Session.js";

export const globalSearch = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.trim() === "") {
      return res.json({ success: true, data: [] });
    }

    const keyword = `%${q}%`;

    // ============================
    // 1) البحث في المستخدمين
    // ============================
    const users = await User.findAll({
      where: {
        name: { $like: keyword },
      },
      limit: 5,
    });

    // ============================
    // 2) البحث في السجلات Logs
    // ============================
    const logs = await Log.findAll({
      where: {
        action: { $like: keyword },
      },
      limit: 5,
    });

    // ============================
    // 3) البحث في الجلسات Sessions
    // ============================
    const sessions = await Session.findAll({
      where: {
        ip: { $like: keyword },
      },
      limit: 5,
    });

    res.json({
      success: true,
      data: {
        users,
        logs,
        sessions,
      },
    });

  } catch (error) {
    console.error("globalSearch error:", error);
    res.status(500).json({ success: false });
  }
};
