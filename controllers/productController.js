const Product = require("../models/productModel");

// GET
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.getAll();

    res.json(products);
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// POST
exports.createProduct = async (req, res) => {
  try {
    const { name, price } = req.body;

    if (!name || !price) {
      return res.status(400).json({
        success: false,
        message: "Nama dan harga wajib diisi",
      });
    }

    await Product.create(name, price);

    res.json({
      success: true,
      message: "Produk berhasil ditambahkan",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// PUT
exports.updateProduct = async (req, res) => {
  try {
    const id = req.params.id;

    const { name, price } = req.body;

    await Product.update(id, name, price);

    res.json({
      success: true,
      message: "Produk berhasil diupdate",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// DELETE
exports.deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;

    await Product.remove(id);

    res.json({
      success: true,
      message: "Produk berhasil dihapus",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
