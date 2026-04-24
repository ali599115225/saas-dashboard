import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import Log from "../models/Log.js";
import { Sequelize } from "sequelize";

export const getDashboardStats = async (req, res) => {
  try {
    const [usersCount, productsCount, ordersCount, revenueAgg, recentOrders, recentLogs] =
      await Promise.all([
        User.count(),
        Product.count(),
        Order.count(),
        Order.findAll({
          attributes: [
            [
              Sequelize.fn("SUM", Sequelize.col("totalAmount") || Sequelize.col("amount") || Sequelize.col("quantity")),
              "revenue",
            ],
          ],
        }),
        Order.findAll({
          limit: 5,
          order: [["createdAt", "DESC"]],
          include: [{ model: User, attributes: ["id", "name", "email"] }],
        }),
        Log.findAll({
          limit: 5,
          order: [["createdAt", "DESC"]],
          include: [{ model: User, as: "user", attributes: ["id", "name", "email"] }],
        }),
      ]);

    const revenue =
      revenueAgg && revenueAgg[0] && revenueAgg[0].dataValues.revenue
        ? Number(revenueAgg[0].dataValues.revenue)
        : 0;

    res.json({
      success: true,
      data: {
        cards: {
          users: usersCount,
          products: productsCount,
          orders: ordersCount,
          revenue,
        },
        recentOrders,
        recentLogs,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};
