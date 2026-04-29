const express = require('express');
const { getOrders, createOrder, getAllOrders } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
const { adminProtect } = require('../middleware/adminMiddleware');

const router = express.Router();

router.use(protect);
router.get('/', getOrders);
router.post('/', createOrder);

// Admin route
router.get('/all', adminProtect, getAllOrders);

module.exports = router;
