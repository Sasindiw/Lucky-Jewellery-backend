const { Op } = require('sequelize');
const Gemstone = require('../models/Gemstone');
const UserInteraction = require('../models/UserInteraction');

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

// @desc    Log user interaction
// @route   POST /api/gemstones/interaction
// @access  Private
exports.logInteraction = async (req, res) => {
  try {
    const { gemstone_id } = req.body;
    
    if (!req.user || !req.user.id) {
       return res.status(401).json({ success: false, message: 'User not authenticated' });
    }

    await UserInteraction.create({
      user_id: req.user.id,
      gemstone_id
    });

    res.status(201).json({ success: true });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Get hybrid recommendations
// @route   GET /api/gemstones/:id/recommendations
// @access  Public
exports.getHybridRecommendations = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : null;
    let historyIds = [];

    if (userId) {
      // Fetch last 5 viewed gems
      const interactions = await UserInteraction.findAll({
        where: { user_id: userId },
        order: [['timestamp', 'DESC']],
        limit: 5,
        attributes: ['gemstone_id']
      });
      historyIds = interactions.map(i => i.gemstone_id);
    }

    // Include the current gemstone ID if not in history
    const currentId = parseInt(req.params.id);
    if (!historyIds.includes(currentId)) {
      historyIds.unshift(currentId);
    }

    // Call Python Hybrid Recommendation endpoint
    const response = await fetch('http://127.0.0.1:5001/hybrid_recommend', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ history_ids: historyIds, top_n: 5 })
    });

    const result = await response.json();

    if (!result.success) {
      return res.status(500).json({ success: false, message: result.message });
    }

    // result.data contains recommended gems from CSV logic
    const recommendedIds = result.data.map(gem => gem.id);
    
    const enrichedGemstones = await Gemstone.findAll({
      where: {
        id: recommendedIds
      }
    });

    // Maintain order suggested by AI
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
      message: 'AI Service error or not running.' 
    });
  }
};
// @desc    Create gemstone
// @route   POST /api/gemstones
// @access  Private/Admin
exports.createGemstone = async (req, res) => {
  try {
    const gemstone = await Gemstone.create(req.body);
    res.status(201).json({ success: true, data: gemstone });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Update gemstone
// @route   PUT /api/gemstones/:id
// @access  Private/Admin
exports.updateGemstone = async (req, res) => {
  try {
    let gemstone = await Gemstone.findByPk(req.params.id);

    if (!gemstone) {
      return res.status(404).json({ success: false, message: 'Gemstone not found' });
    }

    gemstone = await gemstone.update(req.body);

    res.status(200).json({ success: true, data: gemstone });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Delete gemstone
// @route   DELETE /api/gemstones/:id
// @access  Private/Admin
exports.deleteGemstone = async (req, res) => {
  try {
    const gemstone = await Gemstone.findByPk(req.params.id);

    if (!gemstone) {
      return res.status(404).json({ success: false, message: 'Gemstone not found' });
    }

    await gemstone.destroy();

    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};
