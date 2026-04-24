import { getMailer, getFromEmail } from "../config/mailer.js";
import EmailLog from "../models/EmailLog.js";

export async function sendEmail({ to, subject, html, text }) {
  try {
    const transporter = await getMailer();
    const from = await getFromEmail();

    await transporter.sendMail({
      from,
      to,
      subject,
      text: text || "",
      html: html || "",
    });

    await EmailLog.create({
      to,
      subject,
      status: "sent",
    });

    return true;
  } catch (err) {
    console.error("sendEmail error:", err);

    await EmailLog.create({
      to,
      subject,
      status: "failed",
      error: err.message,
    });

    return false;
  }
}
