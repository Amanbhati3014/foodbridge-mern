const express = require('express');
const router = express.Router();
const  auth= require('../middleware/authMiddleware');
const admin= require('../middleware/adminMiddleware');

router.get('/test', auth, (req, res) => {
    res.json({message: "Test route is working!", user: req.user});
});

router.get('/admin', auth, admin, (req, res) => {
    res.json({message: "Admin route is working!", user: req.user});
    });

module.exports = router;