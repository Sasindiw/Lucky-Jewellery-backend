const express = require('express');
const { createOrder, getMyOrders } = require('../controllers/orderController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect); // Protect all order routes

router.post('/', createOrder);
router.get('/myorders', getMyOrders);

module.exports = router;
