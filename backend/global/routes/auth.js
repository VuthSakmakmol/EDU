const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { register, login, getMe } = require('../controllers/authController');

router.post('/register', register);     // Students only
router.post('/login', login);           // Both roles
router.get('/me', auth(), getMe);       // Protected route

module.exports = router;
