const Gemstone = require('../models/Gemstone');

// @desc    Get all gemstones
// @route   GET /api/gemstones
// @access  Public
exports.getGemstones = async (req, res) => {
  try {
    const { type } = req.query;
    let where = {};

    if (type && type !== 'All') {
      where.type = type;
    }

    const gemstones = await Gemstone.findAll({ where });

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
