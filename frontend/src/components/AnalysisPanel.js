// src/components/AnalysisPanel.js
import React, { useEffect, useState } from 'react';
import { fetchMarketChart } from '../api/api';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const AnalysisPanel = () => {
  const [coinId, setCoinId] = useState('bitcoin');
  const [days, setDays] = useState(7);
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    fetchMarketChart(coinId, days).then((res) => {
      const labels = res.data.prices.map(p => new Date(p[0]).toLocaleDateString());
      const prices = res.data.prices.map(p => p[1]);

      setChartData({
        labels,
        datasets: [
          {
            label: `${coinId.toUpperCase()} Price (USD)`,
            data: prices,
            borderColor: 'blue',
            fill: false,
          },
        ],
      });
    });
  }, [coinId, days]);

  return (
    <div style={{ margin: '2rem' }}>
      <h2>📈 Cryptocurrency Detailed Analysis</h2>

      <div>
        <label>Select Coin: </label>
        <select value={coinId} onChange={(e) => setCoinId(e.target.value)}>
          <option value="bitcoin">Bitcoin</option>
          <option value="ethereum">Ethereum</option>
          <option value="solana">Solana</option>
        </select>

        <label style={{ marginLeft: '1rem' }}>Timeframe: </label>
        <select value={days} onChange={(e) => setDays(Number(e.target.value))}>
          <option value={7}>7 Days</option>
          <option value={14}>14 Days</option>
          <option value={30}>30 Days</option>
        </select>
      </div>

      <div style={{ marginTop: '2rem' }}>
        {chartData && <Line data={chartData} />}
      </div>
    </div>
  );
};

export default AnalysisPanel;
