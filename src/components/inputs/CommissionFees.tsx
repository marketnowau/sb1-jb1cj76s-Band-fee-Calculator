import React from 'react';
import { CalculatorData, CommissionType } from '../../types/calculatorTypes';
import InputField from '../ui/InputField';
import ToggleSwitch from '../ui/ToggleSwitch';
import RadioGroup from '../ui/RadioGroup';

interface CommissionFeesProps {
  hasCommission: boolean;
  commissionType: CommissionType;
  commissionPercent: number;
  commissionFlatFee: number;
  onChange: (data: Partial<CalculatorData>) => void;
}

const CommissionFees: React.FC<CommissionFeesProps> = ({ 
  hasCommission, 
  commissionType, 
  commissionPercent, 
  commissionFlatFee, 
  onChange 
}) => {
  return (
    <div className="p-4 space-y-4">
      <h3 className="text-lg font-semibold text-blue-800">Commission / Booking Fees</h3>
      
      <ToggleSwitch
        label="Is there an agent/commission?"
        checked={hasCommission}
        onChange={(checked) => onChange({ hasCommission: checked })}
        helpText="Toggle if you're paying an agent or booking commission"
      />
      
      {hasCommission && (
        <>
          <RadioGroup
            label="Commission Type"
            options={[
              { value: 'percentage', label: 'Percentage (%)' },
              { value: 'flat', label: 'Flat Fee ($)' }
            ]}
            value={commissionType}
            onChange={(value) => onChange({ commissionType: value as CommissionType })}
          />
          
          {commissionType === 'percentage' ? (
            <InputField
              label="Commission Percentage (%)"
              type="number"
              value={commissionPercent}
              min={0}
              max={100}
              onChange={(e) => onChange({ commissionPercent: Number(e.target.value) })}
              helpText="Percentage of the total gig fee"
            />
          ) : (
            <InputField
              label="Commission Flat Fee ($)"
              type="number"
              value={commissionFlatFee}
              min={0}
              onChange={(e) => onChange({ commissionFlatFee: Number(e.target.value) })}
              helpText="Fixed amount paid to agent/booker"
            />
          )}
        </>
      )}
    </div>
  );
};

export default CommissionFees;