const express = require('express');
const router = express.Router();
const {
  getMarketChart,
  getTopGainer,
  getTopLoser,
} = require('../services/coingeckoService'); // Make sure this file exists!

// API routes
router.get('/market_chart/:id', getMarketChart);
router.get('/top_gainer', getTopGainer);
router.get('/top_loser', getTopLoser);

module.exports = router;
