const User = require('./models/User');
const { sequelize } = require('./config/db');

async function checkAdmin() {
  try {
    const admin = await User.findOne({ where: { role: 'admin' } });
    if (admin) {
      console.log(`Admin found: ${admin.email}`);
    } else {
      console.log('No admin found. Creating one...');
      // Be careful: we need a password. Let's not create one unless necessary.
    }
  } catch (err) {
    console.error(err);
  } finally {
    process.exit();
  }
}

checkAdmin();
