import { DownloadGzipPdf } from "../utils/pdf-decompresser";
import { Http } from "../http";
import { excelForPortfolio } from "../uploader/portfolio-summary-excel";

const getYesterday = () => {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  return yesterday.toLocaleDateString("en-GB");
};

// 🔹 Helper to calculate totals for given schemes
// 🔹 Helper to format numbers to 2 decimals
const toFixedNum = (num) => (Number.isFinite(num) ? Number(num.toFixed(2)) : 0);

const toFixed4 = (num) => {
  if (!Number.isFinite(num)) return "0.0000";
  return num.toFixed(4); // always keeps 4 decimal places as string
};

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

  // ✅ Round everything to 2 decimals before returning
  return {
    currentValue: toFixedNum(totals.currentValue),
    purchase: toFixedNum(totals.purchase),
    days: Math.round(totals.days),
    absoluteReturn: toFixedNum(totals.absoluteReturn),
    cagr: toFixedNum(totals.cagr),
    gainLoss: toFixedNum(totals.gainLoss),
  };
};

// 🔹 Method 1: Per-member calculation
export const calculateMemberCagr = (member) => {
  const equityTotals = calcTotals(member.Equity || []);
  const debtTotals = calcTotals(member.Debt || []);
  const goldTotals = calcTotals(member.Gold || []);
  const allTotals = calcTotals([
    ...(member.Equity || []),
    ...(member.Debt || []),
    ...(member.Gold || []),
  ]);

  return {
    allTotals,
    equityTotals,
    debtTotals,
    goldTotals,
  };
};

// 🔹 Method 2: Grand total across all members
export const calculateGrandTotal = (members) => {
  // Flatten all schemes by category
  const equitySchemes = members.flatMap((m) => m.Equity || []);
  const debtSchemes = members.flatMap((m) => m.Debt || []);
  const goldSchemes = members.flatMap((m) => m.Gold || []);

  // Totals per category
  const equityTotals = calcTotals(equitySchemes);
  const debtTotals = calcTotals(debtSchemes);
  const goldTotals = calcTotals(goldSchemes);

  // Grand total
  const grandTotal = calcTotals([
    ...equitySchemes,
    ...debtSchemes,
    ...goldSchemes,
  ]);

  // Percentages (based on purchase — you can swap to currentValue if needed)
  let equityPercent = 0,
    debtPercent = 0,
    goldPercent = 0;
  if (grandTotal.purchase > 0) {
    equityPercent = (equityTotals.purchase / grandTotal.purchase) * 100;
    debtPercent = (debtTotals.purchase / grandTotal.purchase) * 100;
    goldPercent = (goldTotals.purchase / grandTotal.purchase) * 100;
  }

  return {
    grandTotal,
    equityTotals,
    debtTotals,
    goldTotals,
    percentages: {
      equity: toFixedNum(equityPercent),
      debt: toFixedNum(debtPercent),
      gold: toFixedNum(goldPercent),
    },
  };
};

export const handlePdfDownload = (user, type, total,clientTotal) => {
  const pdfSummaryData = {
    pan: user.pan,
    name: user.mappedname,
    userid: user.userid,
    rmid: user.rmid,
    as_on_date: getYesterday(),
    data1: [user.userid, ...user.familymember.map((el) => el.userid)],
    total,
    clientTotal
  };

  Http.loader(true);
  const api = type === "summary" ? Http.apis.summaryPDF : Http.apis.testingPDF;
  DownloadGzipPdf(api, pdfSummaryData);
};

export const exportExcel = (grandTotal, percentages, userList, user) => {
  const excelData = {
    asondate: `Portfolio Valuation Report as on ${getYesterday()}`,
    company: "BFC Capital Pvt Ltd",
    grandTotal: {
      ...grandTotal,
      ...percentages,
    },
    header: [
      "SCHEME",
      "FOLIO NO",
      "BALANCE UNITS",
      "PURCHASE VALUE",
      "CURRENT NAV",
      "CURRENT VALUE",
      "GAIN",
      "HOLDING DAYS",
      "ABSOLUTE(%)",
      "CAGR(%)",
    ],
    portfolioValue: userList.map((member) => {
      const { allTotals, debtTotals, equityTotals, goldTotals } =
        calculateMemberCagr(member);
      const [name, pan] = member._id.split(":");
      return {
        Debt: member.Debt.map((el) => {
          return {
            scheme: el.scheme,
            folio: el.folio,
            unit: toFixedNum(el.unit),
            purchase: toFixedNum(el.purchase),
            cnav: toFixed4(el.cnav),
            currentValue: toFixedNum(el.currentvalue),
            gain: toFixedNum(el.currentvalue - el.purchase),
            days: toFixedNum(Math.round(el.days)),
            absolute: toFixedNum(el.absolute),
            cagr: toFixedNum(el.cagr),
          };
        }),
        Equity: member.Equity.map((el) => {
          return {
            scheme: el.scheme,
            folio: el.folio,
            unit: toFixedNum(el.unit),
            purchase: toFixedNum(el.purchase),
            cnav: toFixed4(el.cnav),
            currentValue: toFixedNum(el.currentvalue),
            gain: toFixedNum(el.currentvalue - el.purchase),
            days: toFixedNum(Math.round(el.days)),
            absolute: toFixedNum(el.absolute),
            cagr: toFixedNum(el.cagr),
          };
        }),
        Gold: member.Gold.map((el) => {
          return {
            scheme: el.scheme,
            folio: el.folio,
            unit: toFixedNum(el.unit),
            purchase: toFixedNum(el.purchase),
            cnav: toFixed4(el.cnav),
            currentValue: toFixedNum(el.currentvalue),
            gain: toFixedNum(el.currentvalue - el.purchase),
            days: toFixedNum(Math.round(el.days)),
            absolute: toFixedNum(el.absolute),
            cagr: toFixedNum(el.cagr),
          };
        }),
        clientTotal: allTotals,
        name,
        pan,
        totaldebt: debtTotals,
        totalequity: equityTotals,
        totalgold: goldTotals,
      };
    }),
    owner: `Client: ${user.mappedname}`,
    reportdate: `Report printed on: ${new Date().toLocaleDateString("en-GB")}`,
    rm: `Relationship Manager: ${user.rm}`,
  };

  excelForPortfolio(excelData, user.mappedname);
};
