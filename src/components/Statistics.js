import React from 'react';
import StatisticLine from './StatisticLine';

function Statistics({ math, science, history, total, mathPercent, sciencePercent, historyPercent }) {
  if (total === 0) {
    return (
      <div className="statistics-container">
        <h2>📊 Your Study Stats</h2>
        <div className="no-data-message">
          No study sessions logged yet — start tracking your progress above!
          <br />
        </div>
      </div>
    );
  }

  return (
    <div className="statistics-container">
      <h2>📊 Your Study Stats</h2>
      
      <div className="stats-summary">
        <div className="total-badge">
          Total Study Sessions: <strong>{total}</strong>
        </div>
      </div>

      <table className="stats-table">
        <thead>
          <tr>
            <th>Subject</th>
            <th>Sessions</th>
            <th>Percentage</th>
          </tr>
        </thead>
        <tbody>
          <StatisticLine 
            label="Math" 
            value={math} 
            unit="sessions" 
            percentage={mathPercent}
          />
          <StatisticLine 
            label="Science" 
            value={science} 
            unit="sessions" 
            percentage={sciencePercent}
          />
          <StatisticLine 
            label="History" 
            value={history} 
            unit="sessions" 
            percentage={historyPercent}
          />
        </tbody>
      </table>

      
      <div className="study-tip">
        {math > science && math > history && "Keep going! Math is your strongest subject!"}
        {science > math && science > history && "Keep going! Science is your strongest subject!"}
        {history > math && history > science && "Keep going! History is your strongest subject!"}
        
        {math === science && math > history && "Math and Science are tied! Keep up both!"}
        {math === history && math > science && "Math and History are tied! Keep up both!"}
        {science === history && science > math && "Science and History are tied! Keep up both!"}

        {math === science && science === history && total > 0 && "Perfect balance! You're doing great in all subjects!"}
      </div>
    </div>
  );
}

export default Statistics;