const express = require('express');
const { getOrders, createOrder, getOrderById } = require('../controllers/orderController');
const authenticate = require('../middleware/authenticate');

const router = express.Router();

// Todas las rutas de orders requieren autenticación
router.use(authenticate);

// GET /api/orders - Mis pedidos
router.get('/', getOrders);

// POST /api/orders - Crear nuevo pedido
router.post('/', createOrder);

// GET /api/orders/:id - Detalle de pedido
router.get('/:id', getOrderById);

module.exports = router;
