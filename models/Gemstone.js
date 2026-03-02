const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Gemstone = sequelize.define('Gemstone', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  variety: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  color: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  carat: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  shape: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  cut: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  treatment: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  price: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  image: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  stock: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'In Stock',
  },
}, {
  tableName: 'gemstones',
  timestamps: false,
});

module.exports = Gemstone;
