import User from "../models/User.js";
import { Sequelize } from "sequelize";

// عدد المستخدمين
export const getUsersCount = async (req, res) => {
  try {
    const count = await User.count();
    res.json({ count });
} catch (error) {
  console.error(error);
  res.status(500).json({ success: false, message: "Server error" });
}

};

// آخر 5 مستخدمين
export const getLatestUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      limit: 5,
      order: [["createdAt", "DESC"]],
    });
    res.json(users);
 } catch (error) {
  console.error(error);
  res.status(500).json({ success: false, message: "Server error" });
}

};

// إحصائيات المستخدمين لكل شهر
export const getUsersMonthlyStats = async (req, res) => {
  try {
    const stats = await User.findAll({
      attributes: [
        [Sequelize.fn("MONTH", Sequelize.col("createdAt")), "month"],
        [Sequelize.fn("COUNT", Sequelize.col("id")), "count"],
      ],
      group: ["month"],
      order: [[Sequelize.literal("month"), "ASC"]],
    });

    res.json(stats);
 } catch (error) {
  console.error(error);
  res.status(500).json({ success: false, message: "Server error" });
}

};
