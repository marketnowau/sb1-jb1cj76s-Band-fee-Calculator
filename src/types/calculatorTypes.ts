export type CommissionType = 'percentage' | 'flat';

export interface CalculatorData {
  // Gig Basics
  gigFee: number;
  bandSize: number;
  isPerforming: boolean;
  
  // Musician Costs
  musicianFee: number;
  rehearsalFee: number;
  rehearsalRequired: boolean;
  
  // Expenses
  travelCost: number;
  equipmentCost: number;
  otherCosts: number;
  
  // Commission
  hasCommission: boolean;
  commissionType: CommissionType;
  commissionPercent: number;
  commissionFlatFee: number;
  
  // Extra
  adminFee: number;
  secondGig: boolean;
  
  // Additional fields for future enhancements
  gigDurationHours: number;
}

export interface CalculationResults {
  totalGigFee: number;
  bandSize: number;
  musicianPayments: number;
  totalExpenses: number;
  commission: number;
  adminFee: number;
  netProfit: number;
  profitMargin: number;
  hourlyRate: number;
}

export const defaultCalculatorData: CalculatorData = {
  gigFee: 3000,
  bandSize: 5,
  isPerforming: true,
  musicianFee: 300,
  rehearsalFee: 50,
  rehearsalRequired: false,
  travelCost: 200,
  equipmentCost: 400,
  otherCosts: 0,
  hasCommission: true,
  commissionType: 'percentage',
  commissionPercent: 10,
  commissionFlatFee: 300,
  adminFee: 100,
  secondGig: false,
  gigDurationHours: 4
};