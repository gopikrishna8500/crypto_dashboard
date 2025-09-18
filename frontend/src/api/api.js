// src/api/api.js
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api/crypto',
});

export const fetchMarketChart = (id, days) =>
  API.get(`/market_chart/${id}?days=${days}`);

export const fetchTopGainer = () => API.get('/top_gainer');
export const fetchTopLoser = () => API.get('/top_loser');
