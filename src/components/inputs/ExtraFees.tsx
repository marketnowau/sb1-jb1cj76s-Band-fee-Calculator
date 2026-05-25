import React from 'react';
import { CalculatorData } from '../../types/calculatorTypes';
import InputField from '../ui/InputField';
import ToggleSwitch from '../ui/ToggleSwitch';

interface ExtraFeesProps {
  adminFee: number;
  secondGig: boolean;
  onChange: (data: Partial<CalculatorData>) => void;
}

const ExtraFees: React.FC<ExtraFeesProps> = ({ 
  adminFee, 
  secondGig, 
  onChange 
}) => {
  return (
    <div className="p-4 space-y-4">
      <h3 className="text-lg font-semibold text-blue-800">Extra Fees</h3>
      
      <InputField
        label="Admin/MD Fee ($)"
        type="number"
        value={adminFee}
        min={0}
        onChange={(e) => onChange({ adminFee: Number(e.target.value) })}
        helpText="Additional fee you take as bandleader/MD"
      />
      
      <ToggleSwitch
        label="Second Gig Same Day?"
        checked={secondGig}
        onChange={(checked) => onChange({ secondGig: checked })}
        helpText="Toggle if you're booking a second gig on the same day"
      />
      
      {/* We could expand this section with second gig details if secondGig is true */}
    </div>
  );
};

export default ExtraFees;