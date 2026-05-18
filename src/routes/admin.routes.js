const express = require('express');
const authenticate = require('../middleware/authenticate');
const requireAdmin = require('../middleware/requireAdmin');
const {
  getAdminProducts,
  createProduct,
  updateProduct,
  getAdminOrders,
  getAdminDashboard,
} = require('../controllers/adminController');

const router = express.Router();

router.use(authenticate);
router.use(requireAdmin);

router.get('/products', getAdminProducts);
router.post('/products', createProduct);
router.patch('/products/:id', updateProduct);
router.get('/orders', getAdminOrders);
router.get('/dashboard', getAdminDashboard);

module.exports = router;
