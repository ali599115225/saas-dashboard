import AuditTrail from "../models/AuditTrail.js";
import User from "../models/User.js";
import { sendEmail } from "../utils/sendEmail.js";
import { resetPasswordTemplate } from "../utils/emailTemplates.js";

// =========================
// Reset Password (Send Code)
// =========================
export const resetPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    // Generate 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000);

    // Save code temporarily (DB or cache)
    user.resetCode = code;
    await user.save();

    // Send email
    const tpl = resetPasswordTemplate(user, code);
    await sendEmail({
      to: user.email,
      subject: tpl.subject,
      html: tpl.html,
    });

    res.json({
      success: true,
      message: "Reset code sent to email",
    });

  } catch (error) {
    console.error("resetPassword error:", error);
    res.status(500).json({ success: false });
  }
};

// =========================
// Get Audit Trail
// =========================
export const getAuditTrail = async (req, res) => {
  try {
    const items = await AuditTrail.findAll({
      order: [["createdAt", "DESC"]],
      include: [{ model: User, attributes: ["id", "name", "email"] }],
    });

    const data = items.map((i) => ({
      id: i.id,
      tableName: i.tableName,
      recordId: i.recordId,
      action: i.action,
      before: i.before,
      after: i.after,
      user: i.User,
      createdAt: i.createdAt,
    }));

    res.json({ success: true, data });
  } catch (error) {
    console.error("getAuditTrail error:", error);
    res.status(500).json({ success: false });
  }
};
