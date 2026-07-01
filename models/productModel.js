const db = require("../config/db");

// Ambil semua produk
exports.getAll = async () => {
  const [rows] = await db.query("SELECT * FROM products ORDER BY id DESC");
  return rows;
};

// Tambah produk
exports.create = async (name, price) => {
  const [result] = await db.query(
    "INSERT INTO products(name, price) VALUES(?, ?)",
    [name, price],
  );

  return result;
};

// Update produk
exports.update = async (id, name, price) => {
  const [result] = await db.query(
    "UPDATE products SET name=?, price=? WHERE id=?",
    [name, price, id],
  );

  return result;
};

// Hapus produk
exports.remove = async (id) => {
  const [result] = await db.query("DELETE FROM products WHERE id=?", [id]);

  return result;
};
