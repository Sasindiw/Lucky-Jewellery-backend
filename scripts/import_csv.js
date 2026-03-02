const fs = require('fs');
const path = require('path');
const { sequelize } = require('../config/db');
const Gemstone = require('../models/Gemstone');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '../.env') });

const csvFilePath = path.join(__dirname, '../../Lucky-Jewellery-AI/gemstones_dataset.csv');
const imagesDir = path.join(__dirname, '../../lucky-jewellery/public/images');

const importCSV = async () => {
  try {
    const fileContent = fs.readFileSync(csvFilePath, 'utf-8');
    const lines = fileContent.split('\n').filter(line => line.trim().length > 0);
    const headers = lines[0].split(',').map(h => h.trim());

    const gemstonesData = [];

    for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',').map(v => v.trim());
        if (values.length !== headers.length) continue;
        
        let row = {};
        for(let j = 0; j < headers.length; j++) {
            row[headers[j]] = values[j];
        }

        const id = row.id;
        // Determine image extension
        let imageName = `gem_${id}.png`;
        if (fs.existsSync(path.join(imagesDir, `gem_${id}.png`))) {
            imageName = `gem_${id}.png`;
        } else if (fs.existsSync(path.join(imagesDir, `gem_${id}.jpg`))) {
            imageName = `gem_${id}.jpg`;
        } else if (fs.existsSync(path.join(imagesDir, `gem_${id}.jpeg`))) {
            imageName = `gem_${id}.jpeg`;
        } else {
            // fallback if not found
            imageName = 'sapphire.png';
        }

        const caratVal = parseFloat(row.carat);
        const price = `$${Math.floor(caratVal * 800 + 100)}`; // Simple logic for price
        const stock = Math.floor(Math.random() * 8) + 1; // 1 to 8

        gemstonesData.push({
            name: `${row.cut} ${row.shape} ${row.variety}`,
            variety: row.variety,
            color: row.color,
            carat: caratVal,
            shape: row.shape,
            cut: row.cut,
            treatment: row.treatment,
            price: price,
            image: imageName,
            stock: stock,
            status: 'In Stock'
        });
    }

    // Append to database (we do not wipe the existing ones as the user requested)
    await Gemstone.bulkCreate(gemstonesData);
    console.log(`Successfully imported ${gemstonesData.length} gemstones from CSV without deleting previous data!`);
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importCSV();
