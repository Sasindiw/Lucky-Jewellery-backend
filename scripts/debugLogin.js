const User = require('../models/User');
const { sequelize } = require('../config/db');
const bcrypt = require('bcryptjs');

async function debug() {
  try {
    const email = 'admin@luckygems.com';
    const user = await User.findOne({ where: { email } });
    
    if (!user) {
      console.log(`❌ User with email ${email} NOT FOUND in database.`);
      const allUsers = await User.findAll();
      console.log(`Found ${allUsers.length} users in table 'users'.`);
      allUsers.forEach(u => console.log(`- ${u.email} (Role: ${u.role})`));
      return;
    }

    console.log(`✅ Found user: ${user.email}`);
    console.log(`Role: ${user.role}`);
    console.log(`Hashed Password in DB: ${user.password}`);
    
    const plainPassword = 'admin123';
    const isMatch = await bcrypt.compare(plainPassword, user.password);
    
    if (isMatch) {
      console.log(`✅ Password check SUCCESSFUL for '${plainPassword}'`);
    } else {
      console.log(`❌ Password check FAILED for '${plainPassword}'`);
    }

  } catch (err) {
    console.error('❌ DATABASE ERROR:', err.message);
  } finally {
    process.exit();
  }
}

debug();
