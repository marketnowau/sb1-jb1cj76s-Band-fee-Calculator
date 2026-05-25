import React from 'react';
import { CalculatorData } from '../../types/calculatorTypes';
import InputField from '../ui/InputField';

interface ExpensesProps {
  travelCost: number;
  equipmentCost: number;
  otherCosts: number;
  onChange: (data: Partial<CalculatorData>) => void;
}

const Expenses: React.FC<ExpensesProps> = ({ 
  travelCost, 
  equipmentCost, 
  otherCosts, 
  onChange 
}) => {
  return (
    <div className="p-4 space-y-4">
      <h3 className="text-lg font-semibold text-blue-800">Expenses</h3>
      
      <InputField
        label="Travel/Accommodation ($)"
        type="number"
        value={travelCost}
        min={0}
        onChange={(e) => onChange({ travelCost: Number(e.target.value) })}
        helpText="Total travel and accommodation costs"
      />
      
      <InputField
        label="Sound & Equipment Hire ($)"
        type="number"
        value={equipmentCost}
        min={0}
        onChange={(e) => onChange({ equipmentCost: Number(e.target.value) })}
        helpText="Cost for sound, lighting, and equipment rental"
      />
      
      <InputField
        label="Other Costs ($)"
        type="number"
        value={otherCosts}
        min={0}
        onChange={(e) => onChange({ otherCosts: Number(e.target.value) })}
        helpText="Additional expenses like meals, parking, etc."
      />
    </div>
  );
};

export default Expenses;