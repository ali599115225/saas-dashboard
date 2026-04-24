import nodemailer from "nodemailer";
import Setting from "../models/Setting.js";

let cachedTransporter = null;

export async function getMailer() {
  if (cachedTransporter) return cachedTransporter;

  const settings = await Setting.findAll();
  const map = {};
  settings.forEach((s) => (map[s.key] = s.value));

  const transporter = nodemailer.createTransport({
    host: map.smtpHost,
    port: Number(map.smtpPort || 587),
    secure: map.smtpSecure === "true",
    auth: {
      user: map.smtpUser,
      pass: map.smtpPass,
    },
  });

  cachedTransporter = transporter;
  return transporter;
}

export async function getFromEmail() {
  const settings = await Setting.findAll();
  const map = {};
  settings.forEach((s) => (map[s.key] = s.value));
  return map.smtpFrom || "no-reply@example.com";
}
