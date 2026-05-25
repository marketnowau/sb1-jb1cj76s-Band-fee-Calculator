import React, { useState, useEffect } from 'react';
import InputSection from './InputSection';
import OutputSection from './OutputSection';
import { CalculatorData, defaultCalculatorData } from '../types/calculatorTypes';
import { calculateResults } from '../utils/calculations';

const Calculator: React.FC = () => {
  const [calculatorData, setCalculatorData] = useState<CalculatorData>(defaultCalculatorData);
  const [results, setResults] = useState(() => calculateResults(defaultCalculatorData));

  useEffect(() => {
    const newResults = calculateResults(calculatorData);
    setResults(newResults);
  }, [calculatorData]);

  const handleInputChange = (data: Partial<CalculatorData>) => {
    setCalculatorData(prev => ({ ...prev, ...data }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <div className="lg:col-span-3 space-y-6">
        <InputSection 
          calculatorData={calculatorData} 
          onChange={handleInputChange} 
        />
      </div>
      <div className="lg:col-span-2 space-y-6">
        <OutputSection results={results} />
      </div>
    </div>
  );
};

export default Calculator;