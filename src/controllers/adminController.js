const pool = require('../config/database');

const resolveCategoryId = async (connection, category, categoryId) => {
  if (categoryId) {
    return categoryId;
  }

  if (!category) {
    return null;
  }

  const [categories] = await connection.query('SELECT id FROM categories WHERE name = ?', [category]);
  return categories[0]?.id || null;
};

const getAdminProducts = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [products] = await connection.query(
      `SELECT p.id, p.name, p.description, p.price, p.imageUrl, p.categoryId,
              p.stock, p.isAvailable, p.rating, p.reviewCount, c.name as category
       FROM products p
       LEFT JOIN categories c ON p.categoryId = c.id
       ORDER BY p.updatedAt DESC`
    );
    connection.release();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Error cargando productos' });
  }
};

const createProduct = async (req, res) => {
  try {
    const { name, description, price, imageUrl, category, categoryId, stock } = req.body;
    if (!name || price === undefined || !description || stock === undefined) {
      return res.status(400).json({ error: 'Nombre, precio, descripcion y stock son obligatorios' });
    }

    const connection = await pool.getConnection();
    const finalCategoryId = await resolveCategoryId(connection, category, categoryId);

    const [result] = await connection.query(
      `INSERT INTO products (name, description, price, imageUrl, categoryId, stock, isAvailable)
       VALUES (?, ?, ?, ?, ?, ?, TRUE)`,
      [name, description, price, imageUrl || null, finalCategoryId, stock]
    );
    connection.release();
    res.status(201).json({ message: 'Producto creado correctamente', id: result.insertId });
  } catch (error) {
    res.status(500).json({ error: 'Error creando producto' });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const allowed = ['name', 'description', 'price', 'imageUrl', 'categoryId', 'stock', 'isAvailable'];
    const updates = [];
    const params = [];
    const connection = await pool.getConnection();

    if (req.body.category !== undefined && req.body.categoryId === undefined) {
      req.body.categoryId = await resolveCategoryId(connection, req.body.category);
    }

    for (const key of allowed) {
      if (req.body[key] !== undefined) {
        updates.push(`${key} = ?`);
        params.push(req.body[key]);
      }
    }

    if (!updates.length) {
      connection.release();
      return res.status(400).json({ error: 'No hay cambios para guardar' });
    }

    params.push(id);
    await connection.query(`UPDATE products SET ${updates.join(', ')} WHERE id = ?`, params);
    connection.release();
    res.json({ message: 'Producto actualizado correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error actualizando producto' });
  }
};

const getAdminOrders = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [orders] = await connection.query(
      `SELECT o.id, o.userId, u.name as customerName, o.status, o.totalAmount,
              o.deliveryAddress, o.city, o.postalCode, o.createdAt
       FROM orders o
       JOIN users u ON o.userId = u.id
       ORDER BY o.createdAt DESC`
    );
    connection.release();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Error cargando pedidos' });
  }
};

const getAdminDashboard = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [summary] = await connection.query(
      `SELECT COUNT(*) as monthlyOrders, COALESCE(SUM(totalAmount), 0) as monthlyRevenue
       FROM orders
       WHERE MONTH(createdAt) = MONTH(CURRENT_DATE())
         AND YEAR(createdAt) = YEAR(CURRENT_DATE())`
    );
    const [topProducts] = await connection.query(
      `SELECT p.name, SUM(oi.quantity) as units
       FROM order_items oi
       JOIN orders o ON oi.orderId = o.id
       JOIN products p ON oi.productId = p.id
       WHERE MONTH(o.createdAt) = MONTH(CURRENT_DATE())
         AND YEAR(o.createdAt) = YEAR(CURRENT_DATE())
       GROUP BY p.id, p.name
       ORDER BY units DESC
       LIMIT 1`
    );
    connection.release();

    res.json({
      monthlyOrders: Number(summary[0]?.monthlyOrders || 0),
      monthlyRevenue: Number(summary[0]?.monthlyRevenue || 0),
      topProduct: topProducts[0]?.name || 'Sin ventas',
    });
  } catch (error) {
    res.status(500).json({ error: 'Error cargando dashboard' });
  }
};

module.exports = {
  getAdminProducts,
  createProduct,
  updateProduct,
  getAdminOrders,
  getAdminDashboard,
};
