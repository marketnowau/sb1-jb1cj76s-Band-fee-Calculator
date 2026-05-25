import React from 'react';
import { CalculationResults } from '../types/calculatorTypes';
import ResultsCard from './results/ResultsCard';
import ProfitMarginGauge from './results/ProfitMarginGauge';
import MinimumFeeCalculator from './results/MinimumFeeCalculator';
import SensitivityAnalysis from './results/SensitivityAnalysis';

interface OutputSectionProps {
  results: CalculationResults;
}

const OutputSection: React.FC<OutputSectionProps> = ({ results }) => {
  return (
    <div className="space-y-6">
      <ResultsCard results={results} />
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="bg-blue-800 p-4">
          <h2 className="text-xl font-bold text-white">Profit Analysis</h2>
        </div>
        
        <div className="p-4 space-y-6">
          <ProfitMarginGauge profitMargin={results.profitMargin} />
          <MinimumFeeCalculator currentResults={results} />
          <SensitivityAnalysis currentResults={results} />
        </div>
      </div>
    </div>
  );
};

export default OutputSection;