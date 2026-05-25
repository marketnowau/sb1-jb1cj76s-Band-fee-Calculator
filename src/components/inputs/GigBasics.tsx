import React from 'react';
import { CalculatorData } from '../../types/calculatorTypes';
import InputField from '../ui/InputField';
import ToggleSwitch from '../ui/ToggleSwitch';

interface GigBasicsProps {
  gigFee: number;
  bandSize: number;
  isPerforming: boolean;
  onChange: (data: Partial<CalculatorData>) => void;
}

const GigBasics: React.FC<GigBasicsProps> = ({ 
  gigFee, 
  bandSize, 
  isPerforming, 
  onChange 
}) => {
  return (
    <div className="p-4 space-y-4">
      <h3 className="text-lg font-semibold text-blue-800">Gig Basics</h3>
      
      <InputField
        label="Total Gig Fee ($)"
        type="number"
        value={gigFee}
        min={0}
        onChange={(e) => onChange({ gigFee: Number(e.target.value) })}
        helpText="The total amount you're charging the client"
      />
      
      <InputField
        label="Band Size (# of musicians)"
        type="number"
        value={bandSize}
        min={1}
        onChange={(e) => onChange({ bandSize: Number(e.target.value) })}
        helpText="Total number of musicians in the band"
      />
      
      <ToggleSwitch
        label="Are you performing too?"
        checked={isPerforming}
        onChange={(checked) => onChange({ isPerforming: checked })}
        helpText="Toggle if you're also performing or just managing"
      />
    </div>
  );
};

export default GigBasics;