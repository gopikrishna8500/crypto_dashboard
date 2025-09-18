import React from 'react';
import './App.css';
import AnalysisPanel from './components/AnalysisPanel';
import GainersLosersPanel from './components/GainersLosersPanel';

function App() {
  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>💰 Crypto Dashboard</h1>
      <GainersLosersPanel />
      <AnalysisPanel />
    </div>
  );
}

export default App;
