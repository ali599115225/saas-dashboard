import Product from "../models/Product.js";

/**
 * GET /products
 * مع دعم البحث + التصفية + الترقيم
 */
export const getProducts = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;

    const where = {};
    if (search) {
      where.name = { [Product.sequelize.Op.like]: `%${search}%` };
    }

    const offset = (page - 1) * limit;

    const { rows, count } = await Product.findAndCountAll({
      where,
      limit: Number(limit),
      offset: Number(offset),
      order: [["createdAt", "DESC"]],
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

/**
 * GET /products/:id
 */
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product)
      return res.status(404).json({ success: false, message: "Product not found" });

    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * POST /products
 */
export const createProduct = async (req, res) => {
  try {
    const { name, price, stock, status } = req.body;

    const product = await Product.create({
      name,
      price,
      stock,
      status,
    });

    res.json({ success: true, data: product, message: "Product created" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * PUT /products/:id
 */
export const updateProduct = async (req, res) => {
  try {
    const { name, price, stock, status } = req.body;

    const product = await Product.findByPk(req.params.id);
    if (!product)
      return res.status(404).json({ success: false, message: "Product not found" });

    await product.update({ name, price, stock, status });

    res.json({ success: true, data: product, message: "Product updated" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * DELETE /products/:id
 */
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product)
      return res.status(404).json({ success: false, message: "Product not found" });

    await product.destroy();

    res.json({ success: true, message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
