const { Op } = require('sequelize');
const Gemstone = require('../models/Gemstone');

// @desc    Get all gemstones
// @route   GET /api/gemstones
// @access  Public
exports.getGemstones = async (req, res) => {
  try {
    const { search, variety, color, shape, minCarat, maxCarat } = req.query;
    let where = {};

    // Search by name or variety
    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { variety: { [Op.iLike]: `%${search}%` } }
      ];
    }

    if (variety && variety !== 'All') {
      where.variety = variety;
    }
    
    if (color && color !== 'All') {
      where.color = color;
    }

    if (shape && shape !== 'All') {
      where.shape = shape;
    }

    // Carat range filtering
    if (minCarat || maxCarat) {
      where.carat = {};
      if (minCarat) where.carat[Op.gte] = parseFloat(minCarat);
      if (maxCarat) where.carat[Op.lte] = parseFloat(maxCarat);
    }

    const gemstones = await Gemstone.findAll({ 
      where,
      order: [['id', 'ASC']]
    });

    res.status(200).json({
      success: true,
      count: gemstones.length,
      data: gemstones,
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Get single gemstone
// @route   GET /api/gemstones/:id
// @access  Public
exports.getGemstone = async (req, res) => {
  try {
    const gemstone = await Gemstone.findByPk(req.params.id);

    if (!gemstone) {
      return res.status(404).json({ success: false, message: 'Gemstone not found' });
    }

    res.status(200).json({ success: true, data: gemstone });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Get recommendations for a gemstone
// @route   GET /api/gemstones/:id/recommendations
// @access  Public
exports.getRecommendations = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Call Python Flask AI service
    const response = await fetch(`http://127.0.0.1:5001/recommend/${id}`);
    const result = await response.json();

    if (!result.success) {
      return res.status(404).json({ success: false, message: result.message });
    }

    // result.data contains recommended gems from CSV
    // We want to get the actual database records to have correct image paths and other info
    const recommendedIds = result.data.map(gem => gem.id);
    
    const enrichedGemstones = await Gemstone.findAll({
      where: {
        id: recommendedIds
      }
    });

    // Sort them back in the order AI suggested
    const sortedRecommendations = recommendedIds.map(id => 
      enrichedGemstones.find(gem => gem.id === id)
    ).filter(Boolean);

    res.status(200).json({
      success: true,
      data: sortedRecommendations,
    });
  } catch (err) {
    res.status(500).json({ 
      success: false, 
      message: 'AI Service error or not running. Please ensure the Python Flask app is started.' 
    });
  }
};
