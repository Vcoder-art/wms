import logo from "../assets/img/logo/logo.webp";
import PortfolioChart from "./portfolio-chart";
import { PortfolioReportCtrl, calculateMemberCagr, calculateGrandTotal } from "../portfolio-report";
import { useEffect, useState } from "react"
import FloatingDownloadButton from "../components/download-button";
import { excelForPortfolio } from "../uploader/portfolio-summary-excel"


function PortfolioPDF() {

    const [userList, setUserList] = useState([]);
    const [user, setUser] = useState(null)
    const headerDetails = []
    const { grandTotal, percentages } = calculateGrandTotal(userList)

    useEffect(() => {
        const data = getUserIds();
        if (data && data.userids.length > 0) {
            PortfolioReportCtrl.getUserPortfolio(data.userids, setUserList);
            setUser(data.user)
        }
    }, []);


    const formatNum = (num) =>
        num ? num.toLocaleString("en-IN", { maximumFractionDigits: 2 }) : "-";


    const getYesterday = () => {
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(today.getDate() - 1);
        return yesterday.toLocaleDateString("en-GB");
    };


    const getUserIds = () => {
        const data = JSON.parse(sessionStorage.getItem("pdfSummaryData"));
        if (data && data.userids.length > 0) {
            return data
        } else {
            return []
        }
    }


    const exportExcel = () => {
        const excelData = {
            asondate: `Portfolio Valuation Report as on ${getYesterday()}`,
            company: "BFC Capital Pvt Ltd",
            grandTotal: {
                ...grandTotal,
                ...percentages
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
                "CAGR(%)"
            ],
            portfolioValue: userList.map(member => {
                const { allTotals, debtTotals, equityTotals, goldTotals } = calculateMemberCagr(member)
                const [name, pan] = member._id.split(":");
                return {
                    Debt: member.Debt.map(el => {
                        return {
                            scheme: el.scheme,
                            folio: el.folio,
                            unit: el.unit,
                            purchase: el.purchase,
                            cnav: el.cnav,
                            currentValue: el.currentvalue,
                            gain: el.currentvalue - el.purchase,
                            days: Math.round(el.days),
                            absolute: el.absolute,
                            cagr: el.cagr
                        }

                    }),
                    Equity: member.Equity.map(el => {
                        return {
                            scheme: el.scheme,
                            folio: el.folio,
                            unit: el.unit,
                            purchase: el.purchase,
                            cnav: el.cnav,
                            currentValue: el.currentvalue,
                            gain: el.currentvalue - el.purchase,
                            days: Math.round(el.days),
                            absolute: el.absolute,
                            cagr: el.cagr
                        }
                    }),
                    Gold: member.Gold.map(el => {
                        return {
                            scheme: el.scheme,
                            folio: el.folio,
                            unit: el.unit,
                            purchase: el.purchase,
                            cnav: el.cnav,
                            currentValue: el.currentvalue,
                            gain: el.currentvalue - el.purchase,
                            days: Math.round(el.days),
                            absolute: el.absolute,
                            cagr: el.cagr
                        }
                    }),
                    clientTotal: allTotals,
                    name,
                    pan,
                    totaldebt: debtTotals,
                    totalequity: equityTotals,
                    totalgold: goldTotals
                }
            }),
            owner: `Client: ${user.mappedname}`,
            reportdate: `Report printed on: ${new Date().toLocaleDateString("en-GB")}`,
            rm: `Relationship Manager: ${user.rm}`
        }

        excelForPortfolio(excelData, user.mappedname)
    }



    return (

        <>
            <main id="main">

                <section className="mt-4 ms-3 py-5" id="run">
                    <div className="container">
                        <div className="row justify-content-center center">
                            <div className="col-md-12 custom-shodow bg-img ">
                                <div className="row mb-3">
                                    <div className="col-md-12 text-center">
                                        <img src={logo} className="img-fluid mx-20" />
                                    </div>
                                </div>
                                {/* pageHeight */}
                                <hr />
                                <div className="d-flex justify-content-between">
                                    <div className=" text-start heading left-add">
                                        <h6 className="personalHeading">
                                            <b>{user?.mappedname}</b>{" "}
                                        </h6>
                                        <div>{user?.pan}</div>
                                        <div style={{ maxWidth: "200px" }}>{user?.add1}</div>
                                        <div>{user?.email}</div>
                                        <div>{user?.mobile}</div>
                                    </div>
                                    <div className="">
                                        <h6>
                                            <b>Portfolio Valuation</b>
                                            <div>As on {getYesterday()}</div>
                                        </h6>
                                        <p>{headerDetails.asondate}</p>
                                    </div>
                                    <div className=" left-add">
                                        <h6 className="personalHeading">
                                            <b>Relationship Manager </b>{" "}
                                        </h6>
                                        <div>{user?.rm}</div>
                                        <div>{user?.rm_email}</div>
                                        <div>{user?.rm_mobile}</div>
                                    </div>
                                </div>
                                <hr />
                                <div className="row justify-content-center">
                                    <div className="col-md-6 text-end">
                                        <PortfolioChart percentages={percentages} />
                                    </div>

                                    <div className="col-md-4 align-self-center">
                                        <div className="box1-main">
                                            <span className="box-1"></span>
                                            <span className="ms-5">
                                                <b>Equity : </b> ({percentages.equity.toFixed(2)} %)
                                            </span>
                                        </div>
                                        <div className="box2-main mt-2">
                                            <span className="box-2"></span>
                                            <span className="ms-5">
                                                <b>Debt : </b>({percentages.debt.toFixed(2)} %)
                                            </span>
                                        </div>
                                        <div className="box3-main mt-2">
                                            <span className="box-3"></span>
                                            <span className="ms-5">
                                                <b>gold : </b>({percentages.gold.toFixed(2)} %)
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="pg-response   mb-5">
                                    <table className="table table-bordered table-striped  ">
                                        <tbody>
                                            <tr>
                                                <th colspan="7" className="text-center text-black">
                                                    Mutual Fund Allocation by Applicant
                                                </th>
                                            </tr>
                                            <tr>
                                                <th>Applicant</th>
                                                <th>Purchase Value</th>
                                                <th>Current Value</th>
                                                <th>Absolute Return (%)</th>
                                                <th>CAGR (%)</th>
                                                <th>Gain Loss</th>
                                                <th>days</th>
                                            </tr>

                                            {userList.map((member, idx) => {
                                                const { allTotals } = calculateMemberCagr(member);
                                                return <tr key={idx}>
                                                    <td>{member._id.replace(":", " - ")}</td>
                                                    <td>{formatNum(allTotals.purchase)}</td>
                                                    <td>{formatNum(allTotals.currentValue)}</td>
                                                    <td>{formatNum(allTotals.absoluteReturn)}</td>
                                                    <td>{formatNum(allTotals.cagr)}</td>
                                                    <td>{formatNum(allTotals.gainLoss)}</td>
                                                    <td>{Math.round(allTotals.days)}</td>
                                                </tr>

                                            })}

                                            <tr className="total">
                                                <th>Total</th>
                                                <th>{formatNum(grandTotal.purchase)}</th>
                                                <th>{formatNum(grandTotal.currentValue)}</th>
                                                <th>{formatNum(grandTotal.absoluteReturn)}</th>
                                                <th>{formatNum(grandTotal.cagr)}</th>
                                                <th>{formatNum(grandTotal.gainLoss)}</th>
                                                <th>{Math.round(grandTotal.days)}</th>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>

                                <div className="pg-response   mb-5">
                                    <table className="table table-bordered table-striped  mutual">
                                        <tbody>
                                            <tr>
                                                <th colspan="11" className="text-center text-black">
                                                    Mutual Fund
                                                </th>
                                            </tr>
                                            <tr>
                                                <th style={{ minWidth: "250px" }}>Scheme</th>
                                                <th>Current NAV</th>
                                                <th>Balance Units</th>
                                                <th>Purchase Value</th>
                                                <th>Current Value</th>
                                                <th>Gain</th>
                                                <th>Holding Days</th>
                                                <th >Abs Ret (%)</th>
                                                <th>CAGR (%)</th>
                                            </tr>

                                            {userList &&
                                                userList.map((member, idx) => {
                                                    const { allTotals, debtTotals, equityTotals, goldTotals } = calculateMemberCagr(member);
                                                    return (
                                                        <>
                                                            <tr key={idx}>
                                                                <td
                                                                    colspan="11"
                                                                    className="text-start name text-blue"
                                                                >
                                                                    {member._id.replace(":", " - ")}
                                                                </td>
                                                            </tr>

                                                            {member.Equity.length > 0 && (
                                                                <tr>
                                                                    <th colspan="11" className="text-start name ">
                                                                        Equity
                                                                    </th>
                                                                </tr>
                                                            )}

                                                            {member.Equity.length > 0 &&
                                                                member.Equity.map((equityData, i) => {
                                                                    return (
                                                                        <>
                                                                            <tr key={i}>
                                                                                <td
                                                                                    // colspan="11"
                                                                                    className="text-start"
                                                                                    style={{ color: "blue" }}
                                                                                >
                                                                                    {equityData.scheme} {equityData.folio}
                                                                                </td>
                                                                                <td>
                                                                                    {equityData.cnav}
                                                                                </td>
                                                                                <td>
                                                                                    {equityData.unit}
                                                                                </td>
                                                                                <td>
                                                                                    {equityData.purchase}
                                                                                </td>
                                                                                <td>
                                                                                    {equityData.currentvalue}
                                                                                </td>
                                                                                <td>
                                                                                    {Math.round(equityData.currentvalue - equityData.purchase)}
                                                                                </td>
                                                                                <td>
                                                                                    {equityData.days}
                                                                                </td>
                                                                                <td>
                                                                                    {equityData.absolute}
                                                                                </td>
                                                                                <td>
                                                                                    {equityData.cagr}
                                                                                </td>
                                                                            </tr>



                                                                        </>
                                                                    );
                                                                })}

                                                            {member.Equity.length > 0 && (
                                                                <tr className="total">
                                                                    <th>Equity Total</th>
                                                                    <th></th>
                                                                    <th></th>

                                                                    <th>{formatNum(equityTotals.purchase)}</th>
                                                                    <th>{formatNum(equityTotals.currentValue)}</th>
                                                                    <th>{formatNum(equityTotals.gainLoss)}</th>
                                                                    <th>{Math.round(equityTotals.days)}</th>
                                                                    <th>{formatNum(equityTotals.absoluteReturn)}</th>
                                                                    <th>{formatNum(equityTotals.cagr)}</th>
                                                                </tr>
                                                            )}

                                                            {member.Debt.length > 0 && (
                                                                <tr>
                                                                    <th colspan="11" className="text-start name ">
                                                                        Debt
                                                                    </th>
                                                                </tr>
                                                            )}

                                                            {member.Debt.length > 0 &&
                                                                member.Debt.map((debtData, i) => {
                                                                    return (
                                                                        <>
                                                                            <tr key={i}>
                                                                                <td
                                                                                    // colspan="11"
                                                                                    className="text-start"
                                                                                    style={{ color: "blue" }}
                                                                                >
                                                                                    {debtData.scheme} {debtData.folio}
                                                                                </td>
                                                                                <td>
                                                                                    {debtData.cnav}
                                                                                </td>
                                                                                <td>
                                                                                    {debtData.unit}
                                                                                </td>
                                                                                <td>
                                                                                    {debtData.purchase}
                                                                                </td>
                                                                                <td>
                                                                                    {debtData.currentvalue}
                                                                                </td>
                                                                                <td>
                                                                                    {Math.round(debtData.currentvalue - debtData.purchase)}
                                                                                </td>
                                                                                <td>
                                                                                    {debtData.days}
                                                                                </td>
                                                                                <td>
                                                                                    {debtData.absolute}
                                                                                </td>
                                                                                <td>
                                                                                    {debtData.cagr}
                                                                                </td>
                                                                            </tr>
                                                                        </>
                                                                    );
                                                                })}

                                                            {member.Debt.length > 0 && (
                                                                <tr className="total">
                                                                    <th>Debt Total</th>
                                                                    <th></th>
                                                                    <th></th>
                                                                    <th>{formatNum(debtTotals.purchase)}</th>
                                                                    <th>{formatNum(debtTotals.currentValue)}</th>
                                                                    <th>{formatNum(debtTotals.gainLoss)}</th>
                                                                    <th>{Math.round(debtTotals.days)}</th>
                                                                    <th>{formatNum(debtTotals.absoluteReturn)}</th>
                                                                    <th>{formatNum(debtTotals.cagr)}</th>
                                                                </tr>
                                                            )}

                                                            {member.Gold.length > 0 && (
                                                                <tr>
                                                                    <th colspan="11" className="text-start name ">
                                                                        Gold
                                                                    </th>
                                                                </tr>
                                                            )}

                                                            {member.Gold.length > 0 &&
                                                                member.Gold.map((goldData, i) => {
                                                                    return (
                                                                        <>
                                                                            <tr key={i}>
                                                                                <td
                                                                                    // colspan="11"
                                                                                    className="text-start"
                                                                                    style={{ color: "blue" }}
                                                                                >
                                                                                    {goldData.scheme} {goldData.folio}
                                                                                </td>
                                                                                <td>
                                                                                    {goldData.cnav}
                                                                                </td>
                                                                                <td>
                                                                                    {goldData.unit}
                                                                                </td>
                                                                                <td>
                                                                                    {goldData.purchase}
                                                                                </td>
                                                                                <td>
                                                                                    {goldData.currentvalue}
                                                                                </td>
                                                                                <td>
                                                                                    {Math.round(goldData.currentvalue - goldData.purchase)}
                                                                                </td>
                                                                                <td>
                                                                                    {goldData.days}
                                                                                </td>
                                                                                <td>
                                                                                    {goldData.absolute}
                                                                                </td>
                                                                                <td>
                                                                                    {goldData.cagr}
                                                                                </td>
                                                                            </tr>



                                                                        </>
                                                                    );
                                                                })}

                                                            {member.Gold.length > 0 && (
                                                                <tr className="total">
                                                                    <th>Gold Total</th>
                                                                    <th></th>
                                                                    <th></th>
                                                                    <th>{formatNum(goldTotals.purchase)}</th>
                                                                    <th>{formatNum(goldTotals.currentValue)}</th>
                                                                    <th>{formatNum(goldTotals.gainLoss)}</th>
                                                                    <th>{Math.round(goldTotals.days)}</th>
                                                                    <th>{formatNum(goldTotals.absoluteReturn)}</th>
                                                                    <th>{formatNum(goldTotals.cagr)}</th>
                                                                </tr>
                                                            )}



                                                            <tr className="total">
                                                                <th>({member._id.replace(":", " - ")})</th>
                                                                <th></th>
                                                                <th></th>
                                                                <th>{formatNum(allTotals.purchase)}</th>
                                                                <th>{formatNum(allTotals.currentValue)}</th>
                                                                <th>{formatNum(allTotals.gainLoss)}</th>
                                                                <th>{Math.round(allTotals.days)}</th>
                                                                <th>{formatNum(allTotals.absoluteReturn)}</th>
                                                                <th>{formatNum(allTotals.cagr)}</th>
                                                            </tr>

                                                        </>
                                                    );
                                                })}
                                            {grandTotal && (
                                                <tr className="total">
                                                    <th>Grand Total</th>
                                                    <th></th>
                                                    <th></th>
                                                    <th>{formatNum(grandTotal.purchase)}</th>
                                                    <th>{formatNum(grandTotal.currentValue)}</th>
                                                    <th>{formatNum(grandTotal.gainLoss)}</th>
                                                    <th>{Math.round(grandTotal.days)}</th>
                                                    <th>{formatNum(grandTotal.absoluteReturn)}</th>
                                                    <th>{formatNum(grandTotal.cagr)}</th>
                                                </tr>
                                            )}

                                        </tbody>
                                    </table>
                                    <div className="footer-h" style={{ marginTop: "2.5rem" }}>
                                        <p>
                                            <b>Disclaimer :</b>
                                        </p>
                                        <p>
                                            This statement is based on the information available with
                                            us, and is only for your reference. The statement from the
                                            respective fund reflects the exact information for the
                                            respective folio. Any discrepancy may please be reported to
                                            us. All investments in Mutual Funds carry risk of loss of
                                            principal. No returns are guaranteed. Any projections are
                                            indicative and subject to market fluctuations. The interest
                                            shown on debt investments & fixed deposits is indicative.
                                            For Income Tax purpose, please ensure you use only interest
                                            certificates from the respective companies. Tax is payable
                                            on your capital gain as per Income Tax Act. Please contact
                                            your Accountant/CA for the same. You can contact us for any
                                            further assistance. Maturity Date, where displayed, is based
                                            on available information. Please confirm with respective AMC
                                            also.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <FloatingDownloadButton exportExcel={exportExcel} />
            </main>
        </>
    );
}

export default PortfolioPDF;
