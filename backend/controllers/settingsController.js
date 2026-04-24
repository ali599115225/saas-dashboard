import User from "../models/User.js";
import Log from "../models/Log.js";
import bcrypt from "bcryptjs";

export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, email } = req.body;

    const data = { name, email };
    if (req.file) data.avatar = `/uploads/avatars/${req.file.filename}`;

    await User.update(data, { where: { id: userId } });

    res.json({ success: true, message: "Profile updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updatePassword = async (req, res) => {
  try {
    const userId = req.user.id;
    const { currentPassword, newPassword } = req.body;

    const user = await User.findByPk(userId);
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch)
      return res.status(400).json({ success: false, message: "Wrong password" });

    const hashed = await bcrypt.hash(newPassword, 10);
    await User.update({ password: hashed }, { where: { id: userId } });

    await Log.create({
      action: "PASSWORD_CHANGE",
      details: "User changed password",
      userId,
    });

    res.json({ success: true, message: "Password updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updatePreferences = async (req, res) => {
  try {
    const userId = req.user.id;
    const { theme, language, notifications } = req.body;

    await User.update(
      { theme, language, notifications },
      { where: { id: userId } }
    );

    res.json({ success: true, message: "Preferences updated" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateIntegrations = async (req, res) => {
  try {
    const userId = req.user.id;
    const { telegramToken, apiKey } = req.body;

    await User.update(
      { telegramToken, apiKey },
      { where: { id: userId } }
    );

    res.json({ success: true, message: "Integrations updated" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMySecurityLogs = async (req, res) => {
  try {
    const userId = req.user.id;

    const logs = await Log.findAll({
      where: { userId },
      order: [["createdAt", "DESC"]],
      limit: 50,
    });

    res.json({ success: true, data: logs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
