// 🔹 Helper to calculate totals for given schemes
const calcTotals = (schemes) => {
  const totals = {
    currentValue: 0,
    purchase: 0,
    days: 0,
    absoluteReturn: 0,
    cagr: 0,
    gainLoss: 0,
  };

  schemes.forEach((el) => {
    totals.currentValue += el.currentvalue;
    totals.purchase += el.purchase;
    totals.days += el.days * el.purchase; // weighted days
  });

  if (totals.purchase > 0) {
    // Weighted avg days
    totals.days = totals.days / totals.purchase;

    // Absolute Return %
    totals.absoluteReturn =
      ((totals.currentValue - totals.purchase) / totals.purchase) * 100;

    // Gain / Loss amount
    totals.gainLoss = totals.currentValue - totals.purchase;

    // CAGR calculation
    if (totals.days > 0) {
      const years = totals.days / 365;
      totals.cagr =
        (Math.pow(totals.currentValue / totals.purchase, 1 / years) - 1) * 100;
    }

    // Special case: < 1 year → annualized return
    if (totals.days <= 365) {
      totals.cagr = (totals.absoluteReturn * 365) / totals.days;
    }
  }

  return totals;
};

// 🔹 Method 1: Per-member calculation
export const calculateMemberCagr = (member) => {
  const equityTotals = calcTotals(member.Equity || []);
  const debtTotals = calcTotals(member.Debt || []);
  const goldTotals = calcTotals(member.Gold || []);
  const allTotals = calcTotals([...(member.Equity || []), ...(member.Debt || []), ...(member.Gold || [])]);
  
  return {
    allTotals,
    equityTotals,
    debtTotals,
    goldTotals
  };
};

// 🔹 Method 2: Grand total across all members
// 🔹 Method 2: Grand total across all members with category percentages
export const calculateGrandTotal = (members) => {
  // Flatten all schemes by category
  const equitySchemes = members.flatMap((m) => m.Equity || []);
  const debtSchemes   = members.flatMap((m) => m.Debt || []);
  const goldSchemes   = members.flatMap((m) => m.Gold || []);

  // Totals per category
  const equityTotals = calcTotals(equitySchemes);
  const debtTotals   = calcTotals(debtSchemes);
  const goldTotals   = calcTotals(goldSchemes);

  // Grand total
  const grandTotal = calcTotals([...equitySchemes, ...debtSchemes, ...goldSchemes]);

  // Percentages (based on purchase — you can swap to currentValue if needed)
  let equityPercent = 0, debtPercent = 0, goldPercent = 0;
  if (grandTotal.purchase > 0) {
    equityPercent = (equityTotals.purchase / grandTotal.purchase) * 100;
    debtPercent   = (debtTotals.purchase / grandTotal.purchase) * 100;
    goldPercent   = (goldTotals.purchase / grandTotal.purchase) * 100;
  }

  return {
    grandTotal,
    equityTotals,
    debtTotals,
    goldTotals,
    percentages: {
      equity: equityPercent,
      debt: debtPercent,
      gold: goldPercent
    }
  };
};


