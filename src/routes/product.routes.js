const express = require('express');
const { getProducts, getProductById, getFeaturedProducts } = require('../controllers/productController');

const router = express.Router();

// GET /api/products - Listar productos
router.get('/', getProducts);

// GET /api/products/featured - Productos destacados (6 más baratos)
router.get('/featured', getFeaturedProducts);

// GET /api/products/:id - Obtener producto por ID
router.get('/:id', getProductById);

module.exports = router;
