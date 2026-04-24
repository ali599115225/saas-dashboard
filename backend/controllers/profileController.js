import User from "../models/User.js";
import Log from "../models/Log.js";
import bcrypt from "bcrypt";

// Email Service
import { sendEmail } from "../utils/sendEmail.js";
import {
  passwordChangedTemplate,
  twoFactorToggledTemplate,
} from "../utils/emailTemplates.js";

// =========================
// Get Profile
// =========================
export const getProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: ["id", "name", "email", "avatar", "twoFactorEnabled"],
    });

    res.json({ success: true, data: user });
  } catch (error) {
    console.error("getProfile error:", error);
    res.status(500).json({ success: false });
  }
};

// =========================
// Update Profile
// =========================
export const updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;

    await User.update(
      { name, email },
      { where: { id: req.user.id } }
    );

    res.json({ success: true, message: "Profile updated" });
  } catch (error) {
    console.error("updateProfile error:", error);
    res.status(500).json({ success: false });
  }
};

// =========================
// Change Password + Email Notification
// =========================
export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findByPk(req.user.id);

    // التحقق من كلمة المرور الحالية
    const match = await bcrypt.compare(currentPassword, user.password);
    if (!match) {
      return res.json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    // تشفير كلمة المرور الجديدة
    const hash = await bcrypt.hash(newPassword, 10);

    // تحديث كلمة المرور
    await User.update(
      { password: hash },
      { where: { id: req.user.id } }
    );

    // إرسال إيميل تأكيد تغيير كلمة المرور
    const tpl = passwordChangedTemplate(user);
    await sendEmail({
      to: user.email,
      subject: tpl.subject,
      html: tpl.html,
    });

    res.json({
      success: true,
      message: "Password changed successfully",
    });

  } catch (error) {
    console.error("changePassword error:", error);
    res.status(500).json({ success: false });
  }
};

// =========================
// Update Avatar
// =========================
export const updateAvatar = async (req, res) => {
  try {
    const { avatar } = req.body;

    await User.update(
      { avatar },
      { where: { id: req.user.id } }
    );

    res.json({ success: true, message: "Avatar updated" });
  } catch (error) {
    console.error("updateAvatar error:", error);
    res.status(500).json({ success: false });
  }
};

// =========================
// Toggle Two-Factor Authentication + Email Notification
// =========================
export const toggleTwoFactor = async (req, res) => {
  try {
    const { enabled } = req.body;

    const user = await User.findByPk(req.user.id);

    await User.update(
      { twoFactorEnabled: !!enabled },
      { where: { id: req.user.id } }
    );

    // إرسال إيميل إشعار تغيير حالة 2FA
    const tpl = twoFactorToggledTemplate(user, enabled);
    await sendEmail({
      to: user.email,
      subject: tpl.subject,
      html: tpl.html,
    });

    res.json({ success: true, message: "Two-factor setting updated" });
  } catch (error) {
    console.error("toggleTwoFactor error:", error);
    res.status(500).json({ success: false });
  }
};

// =========================
// User Activity Logs
// =========================
export const getUserActivity = async (req, res) => {
  try {
    const logs = await Log.findAll({
      where: { userId: req.user.id },
      order: [["createdAt", "DESC"]],
      limit: 50,
    });

    const data = logs.map((l) => ({
      id: l.id,
      action: l.action,
      details: l.details,
      ip: l.ip,
      userAgent: l.userAgent,
      createdAt: l.createdAt,
    }));

    res.json({ success: true, data });
  } catch (error) {
    console.error("getUserActivity error:", error);
    res.status(500).json({ success: false });
  }
};
