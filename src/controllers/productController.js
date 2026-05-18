const pool = require('../config/database');

// GET /api/products - Listar productos (con filtros)
const getProducts = async (req, res) => {
  try {
    const { category, search, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    const connection = await pool.getConnection();
    let query = `
      SELECT p.id, p.name, p.description, p.price, p.imageUrl, p.categoryId, 
             p.stock, p.isAvailable, p.rating, p.reviewCount, c.name as category
      FROM products p
      LEFT JOIN categories c ON p.categoryId = c.id
      WHERE p.isAvailable = TRUE
    `;
    const params = [];

    // Filtro por categoría
    if (category) {
      query += ' AND c.name = ?';
      params.push(category);
    }

    // Búsqueda por nombre/descripción
    if (search) {
      query += ' AND (p.name LIKE ? OR p.description LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm);
    }

    query += ' LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    const [products] = await connection.query(query, params);

    // Contar total
    let countQuery = 'SELECT COUNT(*) as total FROM products p LEFT JOIN categories c ON p.categoryId = c.id WHERE p.isAvailable = TRUE';
    const countParams = [];

    if (category) {
      countQuery += ' AND c.name = ?';
      countParams.push(category);
    }
    if (search) {
      countQuery += ' AND (p.name LIKE ? OR p.description LIKE ?)';
      const searchTerm = `%${search}%`;
      countParams.push(searchTerm, searchTerm);
    }

    const [countResult] = await connection.query(countQuery, countParams);
    const total = countResult[0].total;

    connection.release();

    res.json({
      data: products,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error en getProducts:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

// GET /api/products/:id - Obtener detalle de producto
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    const [products] = await connection.query(
      `SELECT p.id, p.name, p.description, p.price, p.imageUrl, p.categoryId, 
              p.stock, p.isAvailable, p.rating, p.reviewCount, c.name as category
       FROM products p
       LEFT JOIN categories c ON p.categoryId = c.id
       WHERE p.id = ?`,
      [id]
    );

    connection.release();

    if (products.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json(products[0]);
  } catch (error) {
    console.error('Error en getProductById:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

// GET /api/products/featured - Productos destacados (6 más baratos)
const getFeaturedProducts = async (req, res) => {
  try {
    const connection = await pool.getConnection();

    const [products] = await connection.query(
      `SELECT p.id, p.name, p.description, p.price, p.imageUrl, p.categoryId,
              p.stock, p.isAvailable, p.rating, p.reviewCount, c.name as category
       FROM products p
       LEFT JOIN categories c ON p.categoryId = c.id
       WHERE p.isAvailable = TRUE
       ORDER BY p.price ASC
       LIMIT 6`
    );

    connection.release();

    res.json({
      message: '6 productos destacados (más baratos)',
      data: products,
    });
  } catch (error) {
    console.error('Error en getFeaturedProducts:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

module.exports = {
  getProducts,
  getProductById,
  getFeaturedProducts,
};
