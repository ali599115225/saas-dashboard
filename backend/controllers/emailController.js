import { sendEmail } from "../utils/sendEmail.js";
import EmailLog from "../models/EmailLog.js";

export const sendTestEmail = async (req, res) => {
  try {
    const { to } = req.body;

    const ok = await sendEmail({
      to,
      subject: "SMTP Test Email",
      html: "<h2>SMTP is working successfully!</h2>",
    });

    res.json({
      success: ok,
      message: ok ? "Test email sent" : "Failed to send email",
    });
  } catch (error) {
    console.error("sendTestEmail error:", error);
    res.status(500).json({ success: false });
  }
};

export const getEmailLogs = async (req, res) => {
  try {
    const logs = await EmailLog.findAll({
      order: [["createdAt", "DESC"]],
    });

    res.json({ success: true, data: logs });
  } catch (error) {
    console.error("getEmailLogs error:", error);
    res.status(500).json({ success: false });
  }
};
