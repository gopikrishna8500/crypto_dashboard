const axios = require('axios');
const BASE_URL = 'https://api.coingecko.com/api/v3';

// 1. Get chart data for selected coin
exports.getMarketChart = async (req, res) => {
  const { id } = req.params;
  const { days } = req.query;

  try {
    const response = await axios.get(`${BASE_URL}/coins/${id}/market_chart`, {
      params: {
        vs_currency: 'usd',
        days: days,
      },
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch market chart data' });
  }
};

// 2. Get top gainer
exports.getTopGainer = async (req, res) => {
  try {
    const response = await axios.get(`${BASE_URL}/coins/markets`, {
      params: {
        vs_currency: 'usd',
        order: 'price_change_percentage_24h_desc',
        per_page: 1,
        page: 1,
      },
    });

    res.json(response.data[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch top gainer' });
  }
};

// 3. Get top loser
exports.getTopLoser = async (req, res) => {
  try {
    const response = await axios.get(`${BASE_URL}/coins/markets`, {
      params: {
        vs_currency: 'usd',
        order: 'price_change_percentage_24h_asc',
        per_page: 1,
        page: 1,
      },
    });

    res.json(response.data[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch top loser' });
  }
};
