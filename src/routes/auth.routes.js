const express = require('express');
const { register, login, getMe } = require('../controllers/authController');
const authenticate = require('../middleware/authenticate');

const router = express.Router();

// POST /api/auth/register
router.post('/register', register);

// POST /api/auth/login
router.post('/login', login);

// GET /api/auth/me (requiere autenticación)
router.get('/me', authenticate, getMe);

module.exports = router;
