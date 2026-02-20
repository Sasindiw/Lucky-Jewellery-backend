const express = require('express');
const { getGemstones, getGemstone } = require('../controllers/gemstoneController');

const router = express.Router();

router.get('/', getGemstones);
router.get('/:id', getGemstone);

module.exports = router;
