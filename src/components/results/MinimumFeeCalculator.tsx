import React, { useState } from 'react';
import { CalculationResults } from '../../types/calculatorTypes';
import { formatCurrency, formatPercentage } from '../../utils/formatters';
import InputField from '../ui/InputField';

interface MinimumFeeCalculatorProps {
  currentResults: CalculationResults;
}

const MinimumFeeCalculator: React.FC<MinimumFeeCalculatorProps> = ({ currentResults }) => {
  const [targetMargin, setTargetMargin] = useState(25);
  
  // Calculate the minimum fee needed to achieve the target margin
  const calculateMinimumFee = () => {
    const nonProfitCosts = 
      currentResults.musicianPayments + 
      currentResults.totalExpenses - 
      currentResults.adminFee;
    
    // If using percentage-based commission, we need to account for that
    if (currentResults.commission > 0) {
      // Assuming commission is a percentage of total fee
      // Formula: Fee = Costs / (1 - (target margin / 100) - (commission percentage / 100))
      const commissionRate = currentResults.commission / currentResults.totalGigFee;
      return nonProfitCosts / (1 - (targetMargin / 100) - commissionRate);
    } else {
      // Simple calculation without commission
      return nonProfitCosts / (1 - (targetMargin / 100));
    }
  };

  const minimumFee = calculateMinimumFee();
  const feeIncrease = minimumFee - currentResults.totalGigFee;
  const showIncrease = feeIncrease > 0;

  return (
    <div className="bg-blue-50 p-4 rounded-lg space-y-4">
      <h3 className="text-lg font-semibold text-blue-800">Minimum Fee Calculator</h3>
      
      <div className="flex items-end space-x-4">
        <div className="flex-grow">
          <InputField
            label="Target Profit Margin (%)"
            type="number"
            value={targetMargin}
            min={1}
            max={100}
            onChange={(e) => setTargetMargin(Number(e.target.value))}
          />
        </div>
      </div>
      
      <div className="bg-white p-3 rounded border border-blue-100">
        <p className="font-medium text-gray-700">
          To achieve a {formatPercentage(targetMargin)} profit margin, charge at least:
        </p>
        <p className="text-xl font-bold text-blue-800 mt-1">
          {formatCurrency(minimumFee)}
        </p>
        
        {showIncrease && (
          <p className="text-sm text-gray-600 mt-2">
            That's {formatCurrency(feeIncrease)} more than your current fee 
            ({formatPercentage(feeIncrease / currentResults.totalGigFee * 100)} increase)
          </p>
        )}
      </div>
    </div>
  );
};

export default MinimumFeeCalculator;