const { sequelize } = require('../config/db');
const Gemstone = require('../models/Gemstone');
const dotenv = require('dotenv');

dotenv.config();

const gemstones = [
    { name: "Royal Blue Sapphire", carat: "2.5ct", price: "$3,400", type: "Sapphire", color: "Blue", image: "/images/sapphire.png" },
    { name: "Crimson Ruby", carat: "1.8ct", price: "$4,200", type: "Ruby", color: "Red", image: "/images/ruby.png" },
    { name: "Colombian Emerald", carat: "1.5ct", price: "$5,000", type: "Emerald", color: "Green", image: "/images/emerald.png" },
    { name: "Imperial Topaz", carat: "3.2ct", price: "$2,800", type: "Topaz", color: "Yellow", image: "/images/ruby.png" },
    { name: "Amethyst Geode", carat: "4.0ct", price: "$900", type: "Amethyst", color: "Purple", image: "/images/sapphire.png" },
    { name: "Black Opal", carat: "2.1ct", price: "$6,700", type: "Opal", color: "Black", image: "/images/emerald.png" },
    { name: "Pink Diamond", carat: "1.2ct", price: "$12,000", type: "Diamond", color: "Pink", image: "/images/sapphire.png" },
    { name: "Aquamarine Crystal", carat: "5.5ct", price: "$1,500", type: "Aquamarine", color: "Light Blue", image: "/images/emerald.png" },
    { name: "Golden Beryl", carat: "2.8ct", price: "$2,200", type: "Beryl", color: "Gold", image: "/images/ruby.png" },
    { name: "Tanzanite Stud", carat: "3.5ct", price: "$4,800", type: "Tanzanite", color: "Violet-Blue", image: "/images/sapphire.png" },
    { name: "Morganite Oval", carat: "2.4ct", price: "$1,100", type: "Morganite", color: "Peach", image: "/images/ruby.png" },
    { name: "Ruby Marquise", carat: "1.1ct", price: "$3,100", type: "Ruby", color: "Red", image: "/images/ruby.png" },
];

const importData = async () => {
  try {
    await sequelize.sync({ force: true });
    await Gemstone.bulkCreate(gemstones);
    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
