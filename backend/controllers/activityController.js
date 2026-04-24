import Log from "../models/Log.js";
import AuditTrail from "../models/AuditTrail.js";
import ErrorLog from "../models/ErrorLog.js";
import Notification from "../models/Notification.js";


export const getActivityTimeline = async (req, res) => {
  try {
    const userId = req.user.id;

    // Logs
    const logs = await Log.findAll({
      where: { userId },
      order: [["createdAt", "DESC"]],
    });

    // Audit Trail
    const audits = await AuditTrail.findAll({
      where: { userId },
      order: [["createdAt", "DESC"]],
    });

    // Errors
    const errors = await ErrorLog.findAll({
      where: { userId },
      order: [["createdAt", "DESC"]],
    });

    // Notifications
    const notifications = await Notification.findAll({
      where: { userId },
      order: [["createdAt", "DESC"]],
    });

    // دمج كل شيء في Timeline واحد
    const timeline = [];

    logs.forEach((l) =>
      timeline.push({
        type: "log",
        action: l.action,
        details: l.details,
        createdAt: l.createdAt,
      })
    );

    audits.forEach((a) =>
      timeline.push({
        type: "audit",
        action: `${a.action} ${a.tableName}`,
        before: a.before,
        after: a.after,
        createdAt: a.createdAt,
      })
    );

    errors.forEach((e) =>
      timeline.push({
        type: "error",
        message: e.message,
        route: e.route,
        stack: e.stack,
        createdAt: e.createdAt,
      })
    );

    notifications.forEach((n) =>
      timeline.push({
        type: "notification",
        title: n.title,
        message: n.message,
        createdAt: n.createdAt,
      })
    );

    // ترتيب حسب التاريخ
    timeline.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({ success: true, data: timeline });
  } catch (error) {
    console.error("getActivityTimeline error:", error);
    res.status(500).json({ success: false });
  }
};
