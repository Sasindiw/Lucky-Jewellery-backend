const { sequelize } = require('./config/db');
const Gemstone = require('./models/Gemstone');

(async () => {
  try {
    const gems = await Gemstone.findAll({ limit: 10 });
    console.log(JSON.stringify(gems, null, 2));
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
