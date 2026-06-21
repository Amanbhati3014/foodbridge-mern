const express = require('express');
const router = express.Router();
const { register,login } = require('../controllers/authController');
const auth= require('../middleware/authMiddleware');
const admin= require('../middleware/adminMiddleware');

router.post('/register', register);
router.post('/login', login);

module.exports = router;