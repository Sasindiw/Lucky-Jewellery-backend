const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const Gemstone = require('../models/Gemstone');
const User = require('../models/User');
const { sequelize } = require('../config/db');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
exports.createOrder = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { items, total_amount, payment_status } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'No items in order' });
    }

    // Create order
    const order = await Order.create({
      user_id: req.user.id,
      total_amount,
      status: 'Processing', // Orders start in processing once submitted
      payment_status: payment_status || 'Unpaid',
    }, { transaction: t });

    // Create order items and update stock
    const orderItems = [];
    
    for (const item of items) {
      // Find the gemstone
      const gemstone = await Gemstone.findByPk(item.gemstone_id, { transaction: t });
      
      if (!gemstone) {
        throw new Error(`Gemstone with ID ${item.gemstone_id} not found`);
      }
      
      const orderQty = item.quantity || 1;
      
      if (gemstone.stock < orderQty) {
        throw new Error(`Not enough stock for ${gemstone.name}. Available: ${gemstone.stock}`);
      }
      
      // Update stock
      gemstone.stock -= orderQty;
      
      if (gemstone.stock === 0) {
         gemstone.status = 'Sold Out';
      }
      
      await gemstone.save({ transaction: t });
      
      orderItems.push({
        order_id: order.id,
        gemstone_id: item.gemstone_id,
        quantity: orderQty,
      });
    }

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
// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
exports.getOrders = async (req, res) => {
  try {
    const { userId } = req.query;
    const filter = userId ? { where: { user_id: userId } } : {};

    const orders = await Order.findAll({
      ...filter,
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email']
        },
        {
          model: OrderItem,
          include: [Gemstone]
        }
      ],
      order: [['order_date', 'DESC']]
    });

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id
// @access  Private/Admin
exports.updateOrder = async (req, res) => {
  try {
    const { status, payment_status } = req.body;
    const order = await Order.findByPk(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    if (status) order.status = status;
    if (payment_status) order.payment_status = payment_status;

    await order.save();

    res.status(200).json({
      success: true,
      message: 'Order status updated',
      data: order
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};
