import React, { useState } from 'react';
import { CalculationResults } from '../../types/calculatorTypes';
import { formatCurrency, formatPercentage } from '../../utils/formatters';
import InputField from '../ui/InputField';

interface SensitivityAnalysisProps {
  currentResults: CalculationResults;
}

const SensitivityAnalysis: React.FC<SensitivityAnalysisProps> = ({ currentResults }) => {
  const [additionalPerMusician, setAdditionalPerMusician] = useState(50);
  
  // Calculate how profit would change if musician rates were increased
  const calculateNewProfit = () => {
    const musicianCount = currentResults.musicianPayments / (currentResults.musicianPayments / currentResults.bandSize);
    const additionalCost = additionalPerMusician * musicianCount;
    
    const newProfit = currentResults.netProfit - additionalCost;
    const newProfitMargin = (newProfit / currentResults.totalGigFee) * 100;
    
    return {
      newProfit,
      newProfitMargin,
      profitDifference: newProfit - currentResults.netProfit,
      marginDifference: newProfitMargin - currentResults.profitMargin
    };
  };

  const sensitivity = calculateNewProfit();

  return (
    <div className="bg-blue-50 p-4 rounded-lg space-y-4">
      <h3 className="text-lg font-semibold text-blue-800">What If Analysis</h3>
      
      <div className="flex items-end space-x-4">
        <div className="flex-grow">
          <InputField
            label="Additional $ per musician"
            type="number"
            value={additionalPerMusician}
            min={0}
            onChange={(e) => setAdditionalPerMusician(Number(e.target.value))}
          />
        </div>
      </div>
      
      <div className="bg-white p-3 rounded border border-blue-100">
        <p className="font-medium text-gray-700">
          If you paid each musician an extra {formatCurrency(additionalPerMusician)}:
        </p>
        
        <div className="grid grid-cols-2 gap-4 mt-2">
          <div>
            <p className="text-sm text-gray-500">New Profit</p>
            <p className="text-lg font-semibold text-blue-800">
              {formatCurrency(sensitivity.newProfit)}
            </p>
          </div>
          
          <div>
            <p className="text-sm text-gray-500">New Profit Margin</p>
            <p className="text-lg font-semibold text-blue-800">
              {formatPercentage(sensitivity.newProfitMargin)}
            </p>
          </div>
        </div>
        
        <p className="text-sm text-gray-600 mt-2">
          Profit would decrease by {formatCurrency(Math.abs(sensitivity.profitDifference))} 
          ({formatPercentage(Math.abs(sensitivity.marginDifference))} less margin)
        </p>
      </div>
    </div>
  );
};

export default SensitivityAnalysis;