import React from 'react';
import { formatPercentage } from '../../utils/formatters';

interface ProfitMarginGaugeProps {
  profitMargin: number;
}

const ProfitMarginGauge: React.FC<ProfitMarginGaugeProps> = ({ profitMargin }) => {
  // Determine color based on profit margin
  const getMarginColor = (margin: number) => {
    if (margin < 10) return '#EF4444'; // red-500
    if (margin < 25) return '#F59E0B'; // amber-500
    return '#10B981'; // emerald-500
  };
  
  // Calculate the filled percentage (max 100)
  const filledPercentage = Math.min(profitMargin * 2, 100);
  
  // Text status based on profit margin
  const getMarginStatus = (margin: number) => {
    if (margin < 10) return 'Low Margin';
    if (margin < 25) return 'Moderate Margin';
    return 'Healthy Margin';
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800">Profit Margin</h3>
        <div className="flex items-center space-x-2">
          <span className="text-xl font-bold" style={{ color: getMarginColor(profitMargin) }}>
            {formatPercentage(profitMargin)}
          </span>
          <span className="text-sm font-medium text-gray-500">
            ({getMarginStatus(profitMargin)})
          </span>
        </div>
      </div>
      
      <div className="h-6 w-full bg-gray-200 rounded-full overflow-hidden">
        <div 
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{ 
            width: `${filledPercentage}%`,
            backgroundColor: getMarginColor(profitMargin)
          }}
        />
      </div>
      
      <div className="flex justify-between text-xs text-gray-500">
        <span>0%</span>
        <span>25%</span>
        <span>50%+</span>
      </div>
    </div>
  );
};

export default ProfitMarginGauge;