const { sequelize } = require('./config/db');
const Order = require('./models/Order');

async function checkSchema() {
  try {
    const tableInfo = await sequelize.getQueryInterface().describeTable('orders');
    console.log('Orders Table Schema:');
    console.log(JSON.stringify(tableInfo, null, 2));
    process.exit(0);
  } catch (err) {
    console.error('Error checking schema:', err);
    process.exit(1);
  }
}

checkSchema();
