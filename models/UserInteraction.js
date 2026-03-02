const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./User');
const Gemstone = require('./Gemstone');

const UserInteraction = sequelize.define('UserInteraction', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id',
    },
  },
  gemstone_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'gemstones',
      key: 'id',
    },
  },
  timestamp: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  }
}, {
  tableName: 'user_interactions',
  timestamps: false,
  underscored: true,
});

UserInteraction.belongsTo(User, { foreignKey: 'user_id' });
UserInteraction.belongsTo(Gemstone, { foreignKey: 'gemstone_id' });

module.exports = UserInteraction;
