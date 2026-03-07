const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const { connectDB, sequelize } = require('./config/db');

// Initialize Models and Associations
require('./models/index');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Debug middleware to log request details
app.use((req, res, next) => {
  if (req.method !== 'GET') {
    console.log(`DEBUG: ${req.method} ${req.url}`);
    console.log('DEBUG: Content-Type:', req.headers['content-type']);
  }
  next();
});

// Enable CORS
app.use(cors());

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Set static folder for uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Lucky Jewellery API' });
});

// Import Routes
const gemstoneRoutes = require('./routes/gemstoneRoutes');
const authRoutes = require('./routes/authRoutes');
const orderRoutes = require('./routes/orderRoutes');

// Mount Routes
app.use('/api/gemstones', gemstoneRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);

const PORT = process.env.PORT || 5000;

// Sync database and start server
sequelize.sync({ alter: true }).then(() => {
  console.log('Database synchronized with schema refinements');
  app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
  });
}).catch(err => {
  console.error('Unable to sync database:', err);
});
