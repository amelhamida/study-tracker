import React, { useState } from 'react';
import './App.css';
import Button from './components/Button';
import Statistics from './components/Statistics';

function App() {
  const [math, setMath] = useState(0);
  const [science, setScience] = useState(0);
  const [history, setHistory] = useState(0);

  const handleMath = () => {
    setMath(math + 1);
  };

  const handleScience = () => {
    setScience(science + 1);
  };

  const handleHistory = () => {
    setHistory(history + 1);
  };

  // Total sessions
  const total = math + science + history;
  
  // Percentages for each
  const mathPercent = total === 0 ? 0 : ((math / total) * 100).toFixed(1);
  const sciencePercent = total === 0 ? 0 : ((science / total) * 100).toFixed(1);
  const historyPercent = total === 0 ? 0 : ((history / total) * 100).toFixed(1);

  return (
    <div className="app-container">
      <h1>📚 Study Session Tracker 📚</h1>
      <p className="subtitle">Track your Math, Science, and History study time!</p>

      <div className="button-group">
        <Button handleClick={handleMath} text="Math" color="#E74C3C" />
        <Button handleClick={handleScience} text="Science" color="#3498DB" />
        <Button handleClick={handleHistory} text="History" color="#F39C12" />
      </div>

      <Statistics
        math={math}
        science={science}
        history={history}
        total={total}
        mathPercent={mathPercent}
        sciencePercent={sciencePercent}
        historyPercent={historyPercent}
      />
    </div>
  );
}

export default App;