import React from 'react';

function StatisticLine({ label, value, unit, icon, percentage }) {
  return (
    <tr className="statistic-row">
      <td className="stat-label">
        {icon} {label}
      </td>
      <td className="stat-value">
        {value} {unit}
      </td>
      {percentage !== undefined && (
        <td className="stat-percentage">
          {percentage}%
        </td>
      )}
    </tr>
  );
}

export default StatisticLine;