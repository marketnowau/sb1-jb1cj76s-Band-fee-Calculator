import React from 'react';
import { CalculationResults } from '../../types/calculatorTypes';
import { formatCurrency, formatPercentage } from '../../utils/formatters';

interface ResultsCardProps {
  results: CalculationResults;
}

const ResultsCard: React.FC<ResultsCardProps> = ({ results }) => {
  const getMarginColorClass = (margin: number) => {
    if (margin < 10) return 'text-red-600';
    if (margin < 25) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="bg-blue-800 p-4">
        <h2 className="text-xl font-bold text-white">Results Summary</h2>
      </div>
      
      <div className="divide-y divide-gray-200">
        <div className="grid grid-cols-2 gap-4 p-4">
          <div>
            <h3 className="text-sm font-medium text-gray-500">Total Gig Fee</h3>
            <p className="text-2xl font-bold text-blue-800">{formatCurrency(results.totalGigFee)}</p>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500">You Keep (Net Profit)</h3>
            <p className="text-2xl font-bold text-blue-800">{formatCurrency(results.netProfit)}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 p-4">
          <div>
            <h3 className="text-sm font-medium text-gray-500">Musician Payments</h3>
            <p className="text-lg font-semibold text-gray-700">{formatCurrency(results.musicianPayments)}</p>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500">Total Expenses</h3>
            <p className="text-lg font-semibold text-gray-700">{formatCurrency(results.totalExpenses)}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 p-4">
          <div>
            <h3 className="text-sm font-medium text-gray-500">Commission</h3>
            <p className="text-lg font-semibold text-gray-700">{formatCurrency(results.commission)}</p>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500">Profit Margin</h3>
            <p className={`text-lg font-semibold ${getMarginColorClass(results.profitMargin)}`}>
              {formatPercentage(results.profitMargin)}
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 p-4">
          <div>
            <h3 className="text-sm font-medium text-gray-500">Admin/MD Fee</h3>
            <p className="text-lg font-semibold text-gray-700">{formatCurrency(results.adminFee)}</p>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500">Per-Hour Rate</h3>
            <p className="text-lg font-semibold text-gray-700">{formatCurrency(results.hourlyRate)}/hr</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsCard;