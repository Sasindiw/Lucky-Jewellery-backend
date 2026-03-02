const { sequelize } = require('./config/db');

async function addDescriptionColumn() {
  console.log('--- Enhancing Gemstone Registry Schema ---');
  try {
    // 1. Add description column
    const [descCol] = await sequelize.query(
      "SELECT column_name FROM information_schema.columns WHERE table_name='gemstones' AND column_name='description'"
    );

    if (descCol.length === 0) {
      console.log('Adding "description" column to gemstones table...');
      await sequelize.query("ALTER TABLE gemstones ADD COLUMN description TEXT");
      
      // 2. Populate with elegant default descriptions based on variety
      console.log('Populating heritage descriptions...');
      const varieties = [
        ['Sapphire', 'A gemstone of celestial blue brilliance, representing wisdom and royal favor. This specimen exhibits exceptional clarity and a velvet-like depth.'],
        ['Ruby', 'The eternal flame of the gemstone world. This ruby possesses a vibrant, passionate hue, symbolizing strength and noble heritage.'],
        ['Emerald', 'A verdant masterpiece of nature. This emerald showcases the classic lush green "garden" inclusions that authenticate its natural origin.'],
        ['Amethyst', 'A majestic purple specimen known for its spiritual clarity. This gem features a deep, regal saturation and a brilliant internal fire.'],
        ['Citrine', 'A radiant vessel of solar energy. This citrine glows with a warm, optimistic brilliance, perfect for those seeking clarity and success.'],
        ['Aquamarine', 'Captured within this stone is the serene essence of the ocean. Its crystalline blue transparency reflects light with breathtaking tranquility.'],
        ['Garnet', 'A deep, complex specimen with a rich history. This garnet displays a sophisticated crimson brilliance that commands presence.'],
        ['Topaz', 'A versatile and brilliant treasure. This topaz has been selected for its exceptional luster and the way it masterfully dances with ambient light.'],
        ['Spinel', 'Often mistaken for royalty, this spinel holds its own with unparalleled brilliance and a spectrum of colors that rival the finest gems.'],
        ['Diamond', 'The pinnacle of crystalline perfection. This specimen represents indestructible strength and incomparable brilliance, a true heritage asset.'],
        ['Tourmaline', 'A kaleidoscopic wonder, this tourmaline captures multiple light spectra, offering a unique and dynamic visual heritage.']
      ];

      for (const [variety, desc] of varieties) {
        await sequelize.query(
          `UPDATE gemstones SET description = '${desc.replace(/'/g, "''")}' WHERE variety = '${variety}' AND (description IS NULL OR description = '')`
        );
      }
      
      // Fallback for others
      await sequelize.query(
        "UPDATE gemstones SET description = 'A unique and rare specimen from the Lucky Gems master collection, verified for its exquisite heritage and crystalline purity.' WHERE description IS NULL OR description = ''"
      );

    } else {
      console.log('"description" column already exists.');
    }

    console.log('--- Gemstone Registry Enhancement Finalized ---');
    process.exit(0);
  } catch (err) {
    console.error('CRITICAL: Schema enhancement failed:', err);
    process.exit(1);
  }
}

addDescriptionColumn();
