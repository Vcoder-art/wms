import { useEffect, useState } from "react";
import { FaChartLine, FaRegLightbulb } from "react-icons/fa";
import {
  PortfolioReportCtrl,
  calculateMemberCagr,
  calculateGrandTotal,
} from "../portfolio-report";
import { handlePdfDownload, exportExcel } from "../portfolio-report";


const PortfolioReport = () => {
  const [userList, setUserList] = useState([]);
  const [user, setUser] = useState("");
  const [clientTotal,setClientTotal] = useState(new Map())
  const [userids,setUserids] = useState([]);

  useEffect(() => {
    const data = JSON.parse(sessionStorage.getItem("portfolioIds"));
    if (data && data.userids.length > 0) {
      PortfolioReportCtrl.getUserPortfolio(data.userids, setUserList);
      setUser(data.user)
      setUserids(data.userids)
    }
  }, []);

  const formatNum = (num) =>
    num ? num.toLocaleString("en-IN", { maximumFractionDigits: 2 }) : "-";

  const { grandTotal, percentages } = calculateGrandTotal(userList);

  // --- Handlers for export buttons ---
  const handlePdfSummary = () => {
    const list = [];
    clientTotal.forEach((value,key)=> list.push({name:key,...value}));
    handlePdfDownload(user, "summary",{grandTotal,percentages},list,userids)
  };

  const handlePdfValuation = () => {
    const list = [];
    clientTotal.forEach((value,key)=> list.push({name:key,...value,}));
    handlePdfDownload(user, "valuation",{grandTotal,percentages},list,userids)
  };

  const handleExcelSummary = () => {
    exportExcel(grandTotal, percentages, userList, user)
  };

  return (
    <main id="main" style={{ fontSize: "0.85rem", marginBottom: "10%" }}>
      <div className="content-wrapper">
        <div className="page-nav bg-light shadow-sm py-2 mb-2">
          <div className="container-fluid d-flex justify-content-between align-items-center">
            <h5
              className="page-title d-flex align-items-center mb-0"
              style={{ fontSize: "1rem" }}
            >
              <span
                className="page-title-icon bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-2"
                style={{ width: 28, height: 28 }}
              >
                <FaChartLine size="14" />
              </span>
              Portfolio Report
            </h5>

            {/* Export Buttons */}
            <div className="d-flex gap-2">
              <button
                className="btn btn-sm btn-outline-primary"
                onClick={handlePdfSummary}
              >
                PDF Summary
              </button>
              <button
                className="btn btn-sm btn-outline-success"
                onClick={handlePdfValuation}
              >
                PDF Valuation
              </button>
              <button
                className="btn btn-sm btn-outline-info"
                onClick={handleExcelSummary}
              >
                Excel Summary
              </button>
            </div>
          </div>
        </div>
      </div>

      <section>
        <div className="container my-3">
          {userList.length === 0 && (
            <div className="alert alert-warning d-flex align-items-center mb-2 p-2">
              <FaRegLightbulb className="me-2" />
              <span className="fst-italic small">
                This report includes portfolio valuation and returns of currently
                held investments only.
              </span>
            </div>
          )}

          <table
            className="position-relative table table-sm table-striped table-hover align-middle mb-0"
            style={{ fontSize: "0.75rem" }}
          >
            <thead className="table-light sticky-top sticky-header-1">
              <tr className="p-table ">
                <th className="py-1 px-1 fw-bold ">SR.No</th>
                <th className="py-1 px-1 fw-bold">Folio</th>
                <th className="py-1 px-1 fw-bold">Scheme</th>
                <th className="py-1 px-1 fw-bold">Units</th>
                <th className="py-1 px-1 fw-bold">NAV</th>
                <th className="py-1 px-1 fw-bold">Purchase</th>
                <th className="py-1 px-1 fw-bold">Current</th>
                <th className="py-1 px-1 fw-bold">Gain</th>
                <th className="py-1 px-1 fw-bold">Days</th>
                <th className="py-1 px-1 fw-bold">Abs%</th>
                <th className="py-1 px-1 fw-bold">CAGR%</th>
              </tr>
            </thead>
            <tbody>
              {userList.length === 0 && (
                <tr>
                  <td colSpan="100%" className="text-center py-5">
                    <div className="d-flex flex-column align-items-center text-muted">
                      <span className="fw-semibold">No records found</span>
                    </div>
                  </td>
                </tr>
              )}

              {userList.map((member, idx) => {
                const { allTotals, debtTotals, equityTotals,goldTotals } =
                  calculateMemberCagr(member);
                  clientTotal.set(member._id.split(":")[0],{allTotals,debtTotals,equityTotals,goldTotals})
                return (
                  <>
                    {/* Name Section */}
                    <tr>
                      <td colSpan={11} className="text-primary fw-bold">
                        {member._id.replace(":", " - ")}
                      </td>
                    </tr>

                    {/* Equity Section */}
                    {member.Equity.length > 0 && (
                      <>
                        <tr>
                          <td
                            colSpan="11"
                            className="bg-light text-primary fw-bold small py-1 px-2"
                          >
                            Equity
                          </td>
                        </tr>
                        {member.Equity.map((inv, i) => (
                          <tr key={i}>
                            <td className="py-1 px-1">{i + 1}</td>
                            <td className="py-1 px-1">{inv.folio}</td>
                            <td className="py-1 px-1">{inv.scheme}</td>
                            <td className="py-1 px-1">{formatNum(inv.unit)}</td>
                            <td className="py-1 px-1">{formatNum(inv.cnav)}</td>
                            <td className="py-1 px-1">
                              {formatNum(inv.purchase)}
                            </td>
                            <td className="py-1 px-1">
                              {formatNum(inv.currentvalue)}
                            </td>
                            <td className={`py-1 px-1`}>
                              {formatNum(inv.currentvalue - inv.purchase)}
                            </td>
                            <td className="py-1 px-1">{inv.days}</td>
                            <td className="py-1 px-1">
                              <span className="small">{inv.absolute}%</span>
                            </td>
                            <td className="py-1 px-1">
                              <span className="small">{inv.cagr}%</span>
                            </td>
                          </tr>
                        ))}
                        {/* Subtotal Equity */}
                        <tr className="table-secondary fw-bold small">
                          <td colSpan={5} className="py-1 px-2">
                            Sub Total - Equity
                          </td>
                          <td className="py-1 px-1">
                            {formatNum(equityTotals.purchase)}
                          </td>
                          <td className="py-1 px-1">
                            {formatNum(equityTotals.currentValue)}
                          </td>
                          <td className={`py-1 px-1`}>
                            {formatNum(equityTotals.gainLoss)}
                          </td>
                          <td className="py-1 px-1">
                            {Math.round(equityTotals.days)}
                          </td>
                          <td className="py-1 px-1">
                            {formatNum(equityTotals.absoluteReturn)}
                          </td>
                          <td className="py-1 px-1">
                            {formatNum(equityTotals.cagr)}
                          </td>
                        </tr>
                      </>
                    )}

                    {/* Debt Section */}
                    {member.Debt.length > 0 && (
                      <>
                        <tr>
                          <td
                            colSpan="11"
                            className="bg-light text-primary fw-bold small py-1 px-2"
                          >
                            Debt
                          </td>
                        </tr>
                        {member.Debt.map((inv, i) => (
                          <tr key={i}>
                            <td className="py-1 px-1">{i + 1}</td>
                            <td className="py-1 px-1">{inv.folio}</td>
                            <td className="py-1 px-1">{inv.scheme}</td>
                            <td className="py-1 px-1">{formatNum(inv.unit)}</td>
                            <td className="py-1 px-1">{formatNum(inv.cnav)}</td>
                            <td className="py-1 px-1">
                              {formatNum(inv.purchase)}
                            </td>
                            <td className="py-1 px-1">
                              {formatNum(inv.currentvalue)}
                            </td>
                            <td className={`py-1 px-1`}>
                              {formatNum(inv.currentvalue - inv.purchase)}
                            </td>
                            <td className="py-1 px-1">{inv.days}</td>
                            <td className="py-1 px-1">
                              <span className="small">{inv.absolute}%</span>
                            </td>
                            <td className="py-1 px-1">
                              <span className="small">{inv.cagr}%</span>
                            </td>
                          </tr>
                        ))}
                        {/* Subtotal Debt */}
                        <tr className="table-secondary fw-bold small">
                          <td colSpan={5} className="py-1 px-2">
                            Sub Total - Debt
                          </td>
                          <td className="py-1 px-1">
                            {formatNum(debtTotals.purchase)}
                          </td>
                          <td className="py-1 px-1">
                            {formatNum(debtTotals.currentValue)}
                          </td>
                          <td className={`py-1 px-1`}>
                            {formatNum(debtTotals.gainLoss)}
                          </td>
                          <td className="py-1 px-1">
                            {Math.round(debtTotals.days)}
                          </td>
                          <td className="py-1 px-1">
                            {formatNum(debtTotals.absoluteReturn)}
                          </td>
                          <td className="py-1 px-1">
                            {formatNum(debtTotals.cagr)}
                          </td>
                        </tr>
                      </>
                    )}

                           {/* Debt Section */}
                    {member.Gold.length > 0 && (
                      <>
                        <tr>
                          <td
                            colSpan="11"
                            className="bg-light text-primary fw-bold small py-1 px-2"
                          >
                            Gold
                          </td>
                        </tr>
                        {member.Gold.map((inv, i) => (
                          <tr key={i}>
                            <td className="py-1 px-1">{i + 1}</td>
                            <td className="py-1 px-1">{inv.folio}</td>
                            <td className="py-1 px-1">{inv.scheme}</td>
                            <td className="py-1 px-1">{formatNum(inv.unit)}</td>
                            <td className="py-1 px-1">{formatNum(inv.cnav)}</td>
                            <td className="py-1 px-1">
                              {formatNum(inv.purchase)}
                            </td>
                            <td className="py-1 px-1">
                              {formatNum(inv.currentvalue)}
                            </td>
                            <td className={`py-1 px-1`}>
                              {formatNum(inv.currentvalue - inv.purchase)}
                            </td>
                            <td className="py-1 px-1">{inv.days}</td>
                            <td className="py-1 px-1">
                              <span className="small">{inv.absolute}%</span>
                            </td>
                            <td className="py-1 px-1">
                              <span className="small">{inv.cagr}%</span>
                            </td>
                          </tr>
                        ))}
                        {/* Subtotal Debt */}
                        <tr className="table-secondary fw-bold small">
                          <td colSpan={5} className="py-1 px-2">
                            Sub Total - Gold
                          </td>
                          <td className="py-1 px-1">
                            {formatNum(goldTotals.purchase)}
                          </td>
                          <td className="py-1 px-1">
                            {formatNum(goldTotals.currentValue)}
                          </td>
                          <td className={`py-1 px-1`}>
                            {formatNum(goldTotals.gainLoss)}
                          </td>
                          <td className="py-1 px-1">
                            {Math.round(goldTotals.days)}
                          </td>
                          <td className="py-1 px-1">
                            {formatNum(goldTotals.absoluteReturn)}
                          </td>
                          <td className="py-1 px-1">
                            {formatNum(goldTotals.cagr)}
                          </td>
                        </tr>
                      </>
                    )}

                    {/* Client Total */}
                    <tr className="table-secondary fw-bold small sticky-footer-1">
                      <td colSpan={5} className="py-1 px-2 fw-bold">
                        Client Total
                      </td>
                      <td className="py-1 px-1 fw-bold">
                        {formatNum(allTotals.purchase)}
                      </td>
                      <td className="py-1 px-1 fw-bold">
                        {formatNum(allTotals.currentValue)}
                      </td>
                      <td className={`py-1 px-1 fw-bold`}>
                        {formatNum(allTotals.gainLoss)}
                      </td>
                      <td className="fw-bold py-1 px-1">
                        {Math.round(allTotals.days)}
                      </td>
                      <td className="fw-bold py-1 px-1">
                        {formatNum(allTotals.absoluteReturn)}
                      </td>
                      <td className="fw-bold py-1 px-1">
                        {formatNum(allTotals.cagr)}
                      </td>
                    </tr>
                  </>
                );
              })}

              {/* Grand Total */}
              <tr className="table-secondary fw-bold small sticky-footer-1">
                <td colSpan={5} className="py-1 px-2 fw-bold">
                  Grand Total
                </td>
                <td className="py-1 px-1 fw-bold">
                  {formatNum(grandTotal.purchase)}
                </td>
                <td className="py-1 px-1 fw-bold">
                  {formatNum(grandTotal.currentValue)}
                </td>
                <td className={`py-1 px-1 fw-bold`}>
                  {formatNum(grandTotal.gainLoss)}
                </td>
                <td className={`py-1 px-1 fw-bold`}>
                  {Math.round(grandTotal.days)}
                </td>
                <td className={`py-1 px-1 fw-bold`}>
                  {formatNum(grandTotal.absoluteReturn)}
                </td>
                <td className={`py-1 px-1 fw-bold`}>
                  {formatNum(grandTotal.cagr)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
};

export default PortfolioReport;
