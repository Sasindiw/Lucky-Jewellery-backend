const User = require('./User');
const Gemstone = require('./Gemstone');
const Order = require('./Order');
const OrderItem = require('./OrderItem');

// User - Order
User.hasMany(Order, { foreignKey: 'user_id' });
Order.belongsTo(User, { foreignKey: 'user_id' });

// Order - OrderItem
Order.hasMany(OrderItem, { foreignKey: 'order_id' });
OrderItem.belongsTo(Order, { foreignKey: 'order_id' });

// Gemstone - OrderItem
Gemstone.hasMany(OrderItem, { foreignKey: 'gemstone_id' });
OrderItem.belongsTo(Gemstone, { foreignKey: 'gemstone_id' });

module.exports = {
  User,
  Gemstone,
  Order,
  OrderItem,
};
