const express = require('express');
const { getGemstones, getGemstone, getRecommendations } = require('../controllers/gemstoneController');

const router = express.Router();

router.get('/', getGemstones);
router.get('/:id/recommendations', getRecommendations);
router.get('/:id', getGemstone);

module.exports = router;
