const pool = require('../config/database');

// GET /api/orders - Obtener mis pedidos
const getOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const connection = await pool.getConnection();

    const [orders] = await connection.query(
      `SELECT o.id, o.userId, o.status, o.totalAmount, o.deliveryAddress, 
              o.city, o.postalCode, o.notes, o.createdAt, o.updatedAt
       FROM orders o
       WHERE o.userId = ?
       ORDER BY o.createdAt DESC`,
      [userId]
    );

    // Obtener items de cada pedido
    const ordersWithItems = await Promise.all(
      orders.map(async (order) => {
        const [items] = await connection.query(
          `SELECT oi.id, oi.productId, oi.quantity, oi.priceAtPurchase, 
                  p.name, p.imageUrl
           FROM order_items oi
           JOIN products p ON oi.productId = p.id
           WHERE oi.orderId = ?`,
          [order.id]
        );
        return { ...order, items };
      })
    );

    connection.release();

    res.json(ordersWithItems);
  } catch (error) {
    console.error('Error en getOrders:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

// POST /api/orders - Crear nuevo pedido
const createOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { items, deliveryAddress, city, postalCode, notes } = req.body;

    if (!items || items.length === 0 || !deliveryAddress) {
      return res.status(400).json({ error: 'Items y dirección de entrega son requeridos' });
    }

    const connection = await pool.getConnection();

    // Calcular total
    let totalAmount = 0;
    for (const item of items) {
      const [products] = await connection.query('SELECT price FROM products WHERE id = ?', [item.productId]);
      if (products.length === 0) {
        connection.release();
        return res.status(404).json({ error: `Producto ${item.productId} no encontrado` });
      }
      totalAmount += products[0].price * item.quantity;
    }

    // Agregar costo de envío
    const shippingCost = 3.0;
    totalAmount += shippingCost;

    // Insertar pedido
    const [orderResult] = await connection.query(
      `INSERT INTO orders (userId, status, totalAmount, deliveryAddress, city, postalCode, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [userId, 'pendiente', totalAmount, deliveryAddress, city || null, postalCode || null, notes || null]
    );

    const orderId = orderResult.insertId;

    // Insertar items del pedido
    for (const item of items) {
      const [products] = await connection.query('SELECT price FROM products WHERE id = ?', [item.productId]);
      await connection.query(
        `INSERT INTO order_items (orderId, productId, quantity, priceAtPurchase)
         VALUES (?, ?, ?, ?)`,
        [orderId, item.productId, item.quantity, products[0].price]
      );
    }

    connection.release();

    res.status(201).json({
      message: 'Pedido creado exitosamente',
      orderId,
      totalAmount,
    });
  } catch (error) {
    console.error('Error en createOrder:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

// GET /api/orders/:id - Obtener detalle de pedido
const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const connection = await pool.getConnection();

    const [orders] = await connection.query(
      `SELECT o.id, o.userId, o.status, o.totalAmount, o.deliveryAddress,
              o.city, o.postalCode, o.notes, o.createdAt, o.updatedAt
       FROM orders o
       WHERE o.id = ? AND o.userId = ?`,
      [id, userId]
    );

    if (orders.length === 0) {
      connection.release();
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }

    const order = orders[0];

    // Obtener items del pedido
    const [items] = await connection.query(
      `SELECT oi.id, oi.productId, oi.quantity, oi.priceAtPurchase,
              p.name, p.imageUrl
       FROM order_items oi
       JOIN products p ON oi.productId = p.id
       WHERE oi.orderId = ?`,
      [id]
    );

    connection.release();

    res.json({ ...order, items });
  } catch (error) {
    console.error('Error en getOrderById:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

module.exports = {
  getOrders,
  createOrder,
  getOrderById,
};
