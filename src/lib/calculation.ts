export type EMIResult = {
  emi: number;
  totalInterest: number;
  totalAmount: number;
};

export type AmortizationRow = {
  month: number;
  emi: number;
  interest: number;
  principal: number;
  balance: number;
};

export const calculateEMI = (
  principal: number,
  rate: number,
  tenureMonths: number
): EMIResult => {
  if (principal === 0 || rate === 0 || tenureMonths === 0) {
      return { emi: 0, totalInterest: 0, totalAmount: 0 };
  }

  const r = rate / 12 / 100;
  const n = tenureMonths;

  if (rate === 0) {
      // Handle zero interest specific case (though calculator usually doesn't allow 0 rate, but good for edge case)
       const emi = principal / n;
       return {
           emi: Math.round(emi),
           totalInterest: 0,
           totalAmount: Math.round(principal)
       }
  }

  const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalAmount = emi * n;
  const totalInterest = totalAmount - principal;

  return {
    emi: Math.round(emi),
    totalInterest: Math.round(totalInterest),
    totalAmount: Math.round(totalAmount),
  };
};

export const generateAmortizationSchedule = (
  principal: number,
  rate: number,
  tenureMonths: number
): AmortizationRow[] => {
    if (principal === 0 || tenureMonths === 0) return [];

  const r = rate / 12 / 100;
  let balance = principal;
  const schedule: AmortizationRow[] = [];
  
  // Recalculate exact EMI for schedule matching (using unrounded for precision loop if needed, but standard practice is rounded EMI)
  // However, usually detailed schedules adjust the last month. 
  // Let's use the rounded EMI from the function
  const { emi } = calculateEMI(principal, rate, tenureMonths);
  
  if (emi === 0) return [];

  for (let i = 1; i <= tenureMonths; i++) {
    const interest = balance * r;
    let principalComponent = emi - interest;
    
    // Adjust for last month to bring balance to 0 exact
    if (i === tenureMonths) {
        principalComponent = balance;
        // EMI for last month might slightly differ if we strictly force balance to 0, 
        // OR we just show the remaining balance as 0.
        // Let's stick to standard flow:
        // usually balance might be negative or positive small amount due to rounding.
    }
    
    balance = balance - principalComponent;
    
    // If balance is tiny (rounding error), set to 0
    if (balance < 0) balance = 0;

    schedule.push({
      month: i,
      emi: emi,
      interest: Math.round(interest),
      principal: Math.round(principalComponent),
      balance: Math.round(balance),
    });
  }
  
  return schedule;
};
