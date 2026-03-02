const fs = require('fs');
const path = require('path');

const csvFilePath = path.join(__dirname, '../../Lucky-Jewellery-AI/gemstones_dataset.csv');
const imagesDir = path.join(__dirname, '../../lucky-jewellery/public/images');
const sqlOutputFile = path.join(__dirname, '../gemstones_insert.sql');

const generateSQL = () => {
  try {
    const fileContent = fs.readFileSync(csvFilePath, 'utf-8');
    const lines = fileContent.split('\n').filter(line => line.trim().length > 0);
    const headers = lines[0].split(',').map(h => h.trim());

    let sqlContent = '-- SQL Insert statements for Gemstones\n\n';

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
            imageName = 'sapphire.png';
        }

        const caratVal = parseFloat(row.carat);
        const price = `$${Math.floor(caratVal * 800 + 100)}`; // Simple placeholder logic
        const stock = Math.floor(Math.random() * 8) + 1; // 1 to 8 randomly
        const name = `${row.cut} ${row.shape} ${row.variety}`.replace(/'/g, "''");
        const variety = row.variety.replace(/'/g, "''");
        const color = row.color.replace(/'/g, "''");
        const shape = row.shape.replace(/'/g, "''");
        const cut = row.cut.replace(/'/g, "''");
        const treatment = row.treatment.replace(/'/g, "''");

        const sql = `INSERT INTO public.gemstones ("name", variety, color, carat, shape, cut, treatment, price, image, stock, status) VALUES ('${name}', '${variety}', '${color}', ${caratVal}, '${shape}', '${cut}', '${treatment}', '${price}', '${imageName}', ${stock}, 'In Stock');\n`;
        sqlContent += sql;
    }

    fs.writeFileSync(sqlOutputFile, sqlContent, 'utf-8');
    console.log(`Successfully generated SQL insert statements for ${lines.length - 1} gemstones at: ${sqlOutputFile}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
  }
};

generateSQL();
