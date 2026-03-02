const { sequelize } = require('./config/db');
const { QueryTypes } = require('sequelize');

async function updateSchema() {
  console.log('--- Initiating Manual Schema Refinement ---');
  try {
    // 1. Check for status column
    const [statusCol] = await sequelize.query(
      "SELECT column_name FROM information_schema.columns WHERE table_name='orders' AND column_name='status'"
    );

    if (statusCol.length === 0) {
      console.log('Adding "status" column to orders table...');
      await sequelize.query("ALTER TABLE orders ADD COLUMN status VARCHAR(50) DEFAULT 'Processing'");
    } else {
      console.log('"status" column already exists.');
    }

    // 2. Check for payment_status column
    const [paymentCol] = await sequelize.query(
      "SELECT column_name FROM information_schema.columns WHERE table_name='orders' AND column_name='payment_status'"
    );

    if (paymentCol.length === 0) {
      console.log('Adding "payment_status" column to orders table...');
      await sequelize.query("ALTER TABLE orders ADD COLUMN payment_status VARCHAR(50) DEFAULT 'Unpaid'");
    } else {
      console.log('"payment_status" column already exists.');
    }

    console.log('--- Schema Refinement Successfully Finalized ---');
    process.exit(0);
  } catch (err) {
    console.error('CRITICAL: Schema refinement failed:', err);
    process.exit(1);
  }
}

updateSchema();
