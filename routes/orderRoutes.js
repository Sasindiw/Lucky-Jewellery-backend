const express = require('express');
const { createOrder, getMyOrders, getOrders, updateOrder } = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect); // Protect all order routes

router.post('/', createOrder);
router.get('/myorders', getMyOrders);
router.get('/', authorize('admin'), getOrders);
router.put('/:id', authorize('admin'), updateOrder);

module.exports = router;
