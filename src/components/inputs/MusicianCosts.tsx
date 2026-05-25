import React from 'react';
import { CalculatorData } from '../../types/calculatorTypes';
import InputField from '../ui/InputField';
import ToggleSwitch from '../ui/ToggleSwitch';

interface MusicianCostsProps {
  musicianFee: number;
  rehearsalFee: number;
  rehearsalRequired: boolean;
  onChange: (data: Partial<CalculatorData>) => void;
}

const MusicianCosts: React.FC<MusicianCostsProps> = ({ 
  musicianFee, 
  rehearsalFee, 
  rehearsalRequired, 
  onChange 
}) => {
  return (
    <div className="p-4 space-y-4">
      <h3 className="text-lg font-semibold text-blue-800">Musician Costs</h3>
      
      <InputField
        label="Musician Fee Per Person ($)"
        type="number"
        value={musicianFee}
        min={0}
        onChange={(e) => onChange({ musicianFee: Number(e.target.value) })}
        helpText="How much each musician gets paid for the gig"
      />
      
      <ToggleSwitch
        label="Rehearsal Required?"
        checked={rehearsalRequired}
        onChange={(checked) => onChange({ rehearsalRequired: checked })}
        helpText="Toggle if a paid rehearsal is needed"
      />
      
      {rehearsalRequired && (
        <InputField
          label="Rehearsal Fee Per Musician ($)"
          type="number"
          value={rehearsalFee}
          min={0}
          onChange={(e) => onChange({ rehearsalFee: Number(e.target.value) })}
          helpText="Amount paid to each musician for rehearsal"
        />
      )}
    </div>
  );
};

export default MusicianCosts;