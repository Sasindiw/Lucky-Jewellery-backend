const { sequelize } = require('../config/db');
const User = require('../models/User');
const dotenv = require('dotenv');

dotenv.config();

const checkUsers = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected...');

    const count = await User.count();
    console.log(`Current user count: ${count}`);

    if (count === 0) {
      console.log('No users found. Creating a default admin user...');
      const admin = await User.create({
        name: 'Admin User',
        email: 'admin@luckygems.com',
        password: 'admin123'
      });
      console.log('Default Admin Created:');
      console.log('Email: admin@luckygems.com');
      console.log('Password: admin123');
    } else {
      const users = await User.findAll({ attributes: ['id', 'name', 'email'] });
      console.log('Existing users:');
      console.table(users.map(u => u.toJSON()));
      console.log('NOTE: If you added these users manually in SQL without hashing passwords, login will fail.');
    }

    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

checkUsers();
