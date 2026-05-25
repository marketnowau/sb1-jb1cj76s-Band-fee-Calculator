import { CalculatorData, CalculationResults } from '../types/calculatorTypes';

export const calculateResults = (data: CalculatorData): CalculationResults => {
  // Calculate musician payments
  // If you're performing, subtract 1 from band size to avoid paying yourself twice
  const musicianCount = data.isPerforming ? data.bandSize - 1 : data.bandSize;
  
  // Add rehearsal fees if required
  const rehearsalTotal = data.rehearsalRequired ? musicianCount * data.rehearsalFee : 0;
  
  // Total musician payments = (musicians × fee per musician) + total rehearsal fees
  const musicianPayments = (musicianCount * data.musicianFee) + rehearsalTotal;
  
  // Calculate commission
  let commission = 0;
  if (data.hasCommission) {
    if (data.commissionType === 'percentage') {
      // Commission = Total Fee × Commission Percentage
      commission = data.gigFee * (data.commissionPercent / 100);
    } else {
      // Use flat fee directly
      commission = data.commissionFlatFee;
    }
  }
  
  // Total expenses = sum of all cost components
  const totalExpenses = data.travelCost + data.equipmentCost + data.otherCosts;
  
  // Calculate gross profit before admin fee
  const grossProfit = data.gigFee - musicianPayments - totalExpenses - commission;
  
  // Admin fee is taken from the gross profit
  const adminFee = Math.min(data.adminFee, grossProfit);
  
  // Final net profit after admin fee
  const netProfit = grossProfit - adminFee;
  
  // Profit margin = (Net Profit ÷ Total Fee) × 100
  const profitMargin = (netProfit / data.gigFee) * 100;
  
  // Hourly rate = Net Profit ÷ Duration
  const hourlyRate = netProfit / data.gigDurationHours;
  
  return {
    totalGigFee: data.gigFee,
    bandSize: data.bandSize,
    musicianPayments,
    totalExpenses,
    commission,
    adminFee,
    netProfit,
    profitMargin,
    hourlyRate
  };
};