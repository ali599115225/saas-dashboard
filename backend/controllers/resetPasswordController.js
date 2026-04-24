import User from "../models/User.js";
import bcrypt from "bcrypt";
import { sendEmail } from "../utils/sendEmail.js";
import { resetPasswordTemplate } from "../utils/emailTemplates.js";

// =========================
// Step 1 — Request Reset Code
// =========================
export const requestResetCode = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user)
      return res.json({ success: true, message: "If email exists, code sent" });

    const code = Math.floor(100000 + Math.random() * 900000).toString();

    user.resetCode = code;
    user.resetCodeExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 min
    await user.save();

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
    console.error("requestResetCode error:", error);
    res.status(500).json({ success: false });
  }
};

// =========================
// Step 2 — Verify Code
// =========================
export const verifyResetCode = async (req, res) => {
  try {
    const { email, code } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user || !user.resetCode)
      return res.json({ success: false, message: "Invalid code" });

    if (user.resetCode !== code)
      return res.json({ success: false, message: "Invalid code" });

    if (new Date() > new Date(user.resetCodeExpires))
      return res.json({ success: false, message: "Code expired" });

    res.json({ success: true, message: "Code verified" });

  } catch (error) {
    console.error("verifyResetCode error:", error);
    res.status(500).json({ success: false });
  }
};

// =========================
// Step 3 — Set New Password
// =========================
export const setNewPassword = async (req, res) => {
  try {
    const { email, code, newPassword } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user)
      return res.json({ success: false, message: "User not found" });

    if (user.resetCode !== code)
      return res.json({ success: false, message: "Invalid code" });

    if (new Date() > new Date(user.resetCodeExpires))
      return res.json({ success: false, message: "Code expired" });

    const hash = await bcrypt.hash(newPassword, 10);

    user.password = hash;
    user.resetCode = null;
    user.resetCodeExpires = null;
    await user.save();

    res.json({
      success: true,
      message: "Password updated successfully",
    });

  } catch (error) {
    console.error("setNewPassword error:", error);
    res.status(500).json({ success: false });
  }
};
