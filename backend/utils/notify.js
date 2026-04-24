import Notification from "../models/Notification.js";

export async function notify(userId, title, message) {
  try {
    await Notification.create({
      userId,
      title,
      message,
    });
  } catch (err) {
    console.error("Notify error:", err);
  }
}
