import Order from "../models/Order.js";
import User from "../models/User.js";
import Product from "../models/Product.js";

export const getOrders = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;

    const where = {};
    if (search) {
      where.status = search;
    }

    const offset = (page - 1) * limit;

    const { rows, count } = await Order.findAndCountAll({
      where,
      limit: Number(limit),
      offset: Number(offset),
      order: [["createdAt", "DESC"]],
      include: [
        { model: User, attributes: ["id", "name", "email"] },
        { model: Product, attributes: ["id", "name"] },
      ],
    });

    res.json({
      success: true,
      data: rows,
      meta: {
        total: count,
        page: Number(page),
        pages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id, {
      include: [
        { model: User, attributes: ["id", "name", "email"] },
        { model: Product, attributes: ["id", "name"] },
      ],
    });
    if (!order)
      return res.status(404).json({ success: false, message: "Order not found" });

    res.json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createOrder = async (req, res) => {
  try {
    const { userId, productId, quantity, status } = req.body;

    const order = await Order.create({
      userId,
      productId,
      quantity,
      status,
    });

    res.json({ success: true, data: order, message: "Order created" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateOrder = async (req, res) => {
  try {
    const { userId, productId, quantity, status } = req.body;

    const order = await Order.findByPk(req.params.id);
    if (!order)
      return res.status(404).json({ success: false, message: "Order not found" });

    await order.update({ userId, productId, quantity, status });

    res.json({ success: true, data: order, message: "Order updated" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order)
      return res.status(404).json({ success: false, message: "Order not found" });

    await order.destroy();

    res.json({ success: true, message: "Order deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
