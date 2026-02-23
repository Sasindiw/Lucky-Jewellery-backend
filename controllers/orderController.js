const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const Gemstone = require('../models/Gemstone');
const { sequelize } = require('../config/db');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
exports.createOrder = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { items, total_amount } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'No items in order' });
    }

    // Create order
    const order = await Order.create({
      user_id: req.user.id,
      total_amount,
    }, { transaction: t });

    // Create order items
    const orderItems = items.map(item => ({
      order_id: order.id,
      gemstone_id: item.gemstone_id,
      quantity: item.quantity || 1,
    }));

    await OrderItem.bulkCreate(orderItems, { transaction: t });

    await t.commit();

    res.status(201).json({
      success: true,
      data: order,
    });
  } catch (err) {
    await t.rollback();
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { user_id: req.user.id },
      include: [
        {
          model: OrderItem,
          include: [Gemstone]
        }
      ]
    });

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};
