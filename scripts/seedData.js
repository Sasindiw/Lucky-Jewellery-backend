const { sequelize } = require('../config/db');
const Gemstone = require('../models/Gemstone');
const User = require('../models/User');
const dotenv = require('dotenv');

dotenv.config();

const gemstones = [
    { name: "Royal Blue Sapphire", variety: "Sapphire", color: "Blue", carat: 2.5, shape: "Oval", cut: "Excellent", treatment: "Heat-treated", price: "$3,400", image: "/images/sapphire.png", stock: 5, status: "In Stock" },
    { name: "Crimson Ruby", variety: "Ruby", color: "Red", carat: 1.8, shape: "Round", cut: "Very Good", treatment: "Natural", price: "$4,200", image: "/images/ruby.png", stock: 2, status: "Low Stock" },
    { name: "Colombian Emerald", variety: "Emerald", color: "Green", carat: 1.5, shape: "Emerald", cut: "Excellent", treatment: "Minor Oil", price: "$5,000", image: "/images/emerald.png", stock: 0, status: "Out of Stock" },
    { name: "Imperial Topaz", variety: "Topaz", color: "Yellow", carat: 3.2, shape: "Pear", cut: "Good", treatment: "None", price: "$2,800", image: "/images/ruby.png", stock: 8, status: "In Stock" },
    { name: "Amethyst Geode", variety: "Amethyst", color: "Purple", carat: 4.0, shape: "Trilliant", cut: "Excellent", treatment: "None", price: "$900", image: "/images/sapphire.png", stock: 12, status: "In Stock" },
    { name: "Black Opal", variety: "Opal", color: "Black", carat: 2.1, shape: "Oval", cut: "Very Good", treatment: "Smoked", price: "$6,700", image: "/images/emerald.png", stock: 3, status: "In Stock" },
    { name: "Pink Diamond", variety: "Diamond", color: "Pink", carat: 1.2, shape: "Heart", cut: "Excellent", treatment: "None", price: "$12,000", image: "/images/sapphire.png", stock: 1, status: "Low Stock" },
    { name: "Aquamarine Crystal", variety: "Aquamarine", color: "Light Blue", carat: 5.5, shape: "Emerald", cut: "Excellent", treatment: "Heat-treated", price: "$1,500", image: "/images/emerald.png", stock: 6, status: "In Stock" },
    { name: "Golden Beryl", variety: "Beryl", color: "Gold", carat: 2.8, shape: "Oval", cut: "Very Good", treatment: "None", price: "$2,200", image: "/images/ruby.png", stock: 4, status: "In Stock" },
    { name: "Tanzanite Stud", variety: "Tanzanite", color: "Violet-Blue", carat: 3.5, shape: "Round", cut: "Excellent", treatment: "Heat-treated", price: "$4,800", image: "/images/sapphire.png", stock: 2, status: "Low Stock" },
    { name: "Morganite Oval", variety: "Morganite", color: "Peach", carat: 2.4, shape: "Oval", cut: "Very Good", treatment: "None", price: "$1,100", image: "/images/ruby.png", stock: 10, status: "In Stock" },
    { name: "Ruby Marquise", variety: "Ruby", color: "Red", carat: 1.1, shape: "Marquise", cut: "Excellent", treatment: "Natural", price: "$3,100", image: "/images/ruby.png", stock: 7, status: "In Stock" },
];

const importData = async () => {
  try {
    // sync({ force: true }) recreates the tables
    await sequelize.sync({ force: true });
    
    // Create initial admin user
    await User.create({
      name: 'Admin User',
      email: 'admin@luckygems.com',
      password: 'admin123',
      role: 'admin'
    });

    // Gemstone data insertion is commented out as requested
    // await Gemstone.bulkCreate(gemstones);
    
    console.log('User Tables Synced & Admin Created!');
    console.log('Note: Gemstone data was NOT imported.');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
