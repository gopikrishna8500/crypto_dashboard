import React, { useEffect, useState } from 'react';
import axios from 'axios';

const GainersLosersPanel = () => {
  const [gainer, setGainer] = useState(null);
  const [loser, setLoser] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/crypto/top_gainer')
      .then(res => setGainer(res.data))
      .catch(err => console.error('Error fetching gainer:', err));

    axios.get('http://localhost:5000/api/crypto/top_loser')
      .then(res => setLoser(res.data))
      .catch(err => console.error('Error fetching loser:', err));
  }, []);

  return (
    <div style={{ display: 'flex', justifyContent: 'space-around', margin: '2rem' }}>
      {gainer && (
        <div style={{ border: '2px solid green', padding: '1rem', borderRadius: '10px', width: '40%' }}>
          <h3>📈 Top Gainer</h3>
          <p><strong>{gainer.name} ({gainer.symbol.toUpperCase()})</strong></p>
          <p>Price: ${gainer.current_price}</p>
          <p style={{ color: 'green' }}>+{gainer.price_change_percentage_24h.toFixed(2)}%</p>
        </div>
      )}
      {loser && (
        <div style={{ border: '2px solid red', padding: '1rem', borderRadius: '10px', width: '40%' }}>
          <h3>📉 Top Loser</h3>
          <p><strong>{loser.name} ({loser.symbol.toUpperCase()})</strong></p>
          <p>Price: ${loser.current_price}</p>
          <p style={{ color: 'red' }}>{loser.price_change_percentage_24h.toFixed(2)}%</p>
        </div>
      )}
    </div>
  );
};

export default GainersLosersPanel;
