import React from 'react';
import { CalculatorData } from '../types/calculatorTypes';
import GigBasics from './inputs/GigBasics';
import MusicianCosts from './inputs/MusicianCosts';
import Expenses from './inputs/Expenses';
import CommissionFees from './inputs/CommissionFees';
import ExtraFees from './inputs/ExtraFees';

interface InputSectionProps {
  calculatorData: CalculatorData;
  onChange: (data: Partial<CalculatorData>) => void;
}

const InputSection: React.FC<InputSectionProps> = ({ calculatorData, onChange }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="bg-blue-800 p-4">
        <h2 className="text-xl font-bold text-white">Input Details</h2>
      </div>
      
      <div className="divide-y divide-gray-200">
        <GigBasics 
          gigFee={calculatorData.gigFee}
          bandSize={calculatorData.bandSize}
          isPerforming={calculatorData.isPerforming}
          onChange={onChange}
        />
        
        <MusicianCosts 
          musicianFee={calculatorData.musicianFee}
          rehearsalFee={calculatorData.rehearsalFee}
          rehearsalRequired={calculatorData.rehearsalRequired}
          onChange={onChange}
        />
        
        <Expenses 
          travelCost={calculatorData.travelCost}
          equipmentCost={calculatorData.equipmentCost}
          otherCosts={calculatorData.otherCosts}
          onChange={onChange}
        />
        
        <CommissionFees 
          hasCommission={calculatorData.hasCommission}
          commissionType={calculatorData.commissionType}
          commissionPercent={calculatorData.commissionPercent}
          commissionFlatFee={calculatorData.commissionFlatFee}
          onChange={onChange}
        />
        
        <ExtraFees 
          adminFee={calculatorData.adminFee}
          secondGig={calculatorData.secondGig}
          onChange={onChange}
        />
      </div>
    </div>
  );
};

export default InputSection;