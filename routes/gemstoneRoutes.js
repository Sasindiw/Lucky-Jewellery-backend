const express = require('express');
const { 
    getGemstones, 
    getGemstone, 
    logInteraction, 
    getHybridRecommendations,
    createGemstone,
    updateGemstone,
    deleteGemstone
} = require('../controllers/gemstoneController');
const { protect, optionalProtect, authorize } = require('../middleware/auth');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.get('/', getGemstones);
router.post('/interaction', protect, logInteraction);
router.get('/:id/recommendations', optionalProtect, getHybridRecommendations);
router.get('/:id', getGemstone);

// Admin routes
router.post('/', protect, authorize('admin'), upload.any(), createGemstone);
router.put('/:id', protect, authorize('admin'), upload.any(), updateGemstone);
router.delete('/:id', protect, authorize('admin'), deleteGemstone);

module.exports = router;
