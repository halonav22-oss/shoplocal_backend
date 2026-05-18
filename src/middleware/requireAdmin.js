const pool = require('../config/database');

const requireAdmin = async (req, res, next) => {
  try {
    const connection = await pool.getConnection();
    const [users] = await connection.query('SELECT role FROM users WHERE id = ?', [req.user.id]);
    connection.release();

    if (!users.length || users[0].role !== 'admin') {
      return res.status(403).json({ error: 'Acceso reservado a administradores' });
    }

    next();
  } catch (error) {
    res.status(500).json({ error: 'Error comprobando permisos' });
  }
};

module.exports = requireAdmin;
