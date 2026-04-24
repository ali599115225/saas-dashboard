import Notification from "../models/Notification.js";

export const getNotifications = async (req, res) => {
  try {
    const items = await Notification.findAll({
      where: { userId: req.user.id },
      order: [["createdAt", "DESC"]],
    });

    res.json({ success: true, data: items });
  } catch (error) {
    console.error("getNotifications error:", error);
    res.status(500).json({ success: false });
  }
};

export const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;

    await Notification.update(
      { read: true },
      { where: { id, userId: req.user.id } }
    );

    res.json({ success: true });
  } catch (error) {
    console.error("markAsRead error:", error);
    res.status(500).json({ success: false });
  }
};

export const markAllAsRead = async (req, res) => {
  try {
    await Notification.update(
      { read: true },
      { where: { userId: req.user.id } }
    );

    res.json({ success: true });
  } catch (error) {
    console.error("markAllAsRead error:", error);
    res.status(500).json({ success: false });
  }
};
