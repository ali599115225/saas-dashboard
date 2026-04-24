import Session from "../models/Session.js";
import User from "../models/User.js";

export const getMySessions = async (req, res) => {
  try {
    const userId = req.user.id;

    const sessions = await Session.findAll({
      where: { userId },
      include: [{ model: User, attributes: ["id", "name", "email"] }],
      order: [["createdAt", "DESC"]],
    });

    res.json({ success: true, data: sessions });
  } catch (error) {
    console.error("getMySessions error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const revokeSession = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const session = await Session.findByPk(id);

    if (!session || session.userId !== userId) {
      return res
        .status(404)
        .json({ success: false, message: "Session not found" });
    }

    session.isRevoked = true;
    await session.save();

    res.json({ success: true, message: "Session terminated" });
  } catch (error) {
    console.error("revokeSession error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const revokeAllMySessions = async (req, res) => {
  try {
    const userId = req.user.id;

    await Session.update(
      { isRevoked: true },
      { where: { userId } }
    );

    res.json({ success: true, message: "All sessions terminated" });
  } catch (error) {
    console.error("revokeAllMySessions error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
