import React, { useEffect, useState } from "react";
import { FaArrowDown, FaArrowUp, FaChartLine } from "react-icons/fa";
import { columns, PortfolioController } from "../portfolio";
import PortfolioPDF from "./portfolio-pdf";
import { downloadPdf } from "../uploader/pdf-downloader";
import Select from "react-select";

const Portfolio = () => {
  const [familySnapshot, setFamilySnapshot] = useState("");
  const [familyPortfolio, setFamilyPortfolio] = useState([]);
  const [equityWisedData, setEquityWisedData] = useState([]);
  const [debtWisedData, setDebtWisedData] = useState([]);
  const [otherWisedData, setOtherWisedData] = useState([]);
  const [equityTotal, setEquityTotal] = useState("");
  const [debtTotal, setDebtTotal] = useState("");
  const [otherTotal, setOtherTotal] = useState("");

  const [portfolioTotal, setPortfolioTotal] = useState("");

  //dropdown related states
  const [nameOrPanList, setNameOrPanList] = useState([]);
  const [applicant, setApplicant] = useState("");
  const [nameOrPanValue, setNameOrPanValue] = useState("");

  //showing message top on table
  const [showingName, setShowingName] = useState("");
  const [portfolioData, setPortfolioData] = useState({});

  useEffect(() => {
    if (applicant) {
      const time = setTimeout(() => {
        //api call and set setNameOrPanList
        PortfolioController.searchNameOrPan(applicant, setNameOrPanList);
      }, 500);
      return () => clearTimeout(time);
    }
  }, [applicant]);

  const onShow = () => {
    setShowingName(nameOrPanValue.label);
    PortfolioController.getFamilySnapshot(
      nameOrPanValue.value,
      setFamilySnapshot
    );
    PortfolioController.getFamilyPortfolio(
      nameOrPanValue.value,
      setFamilyPortfolio
    );
    PortfolioController.getDetailedPortfolio(
      nameOrPanValue.value,
      handleDetailedPortfolio,
      false,
      clearDetailedPortfolio
    );
  };

  const clearDetailedPortfolio = () => {
    setEquityWisedData([]);
    setDebtWisedData([]);
    setOtherWisedData([]);
    setEquityTotal(0);
    setDebtTotal(0);
    setOtherTotal(0);
    setPortfolioTotal(0);
  };

  const handleDetailedPortfolio = (data, total) => {
    setEquityWisedData(data.equity.data);
    setDebtWisedData(data.debt.data);
    setOtherWisedData(data.other.data);
    setEquityTotal(data.equity.total);
    setDebtTotal(data.debt.total);
    setOtherTotal(data.other.total);
    // setDetailedPortfolio({ ...detailedPortfolio, rows: data.rows });
    setPortfolioTotal(total);
  };

  const loadPortfolioDetailed = (el) => {
    if (el.Pan) {
      setShowingName(`${el.Name}/${el.Pan}`);
    } else {
      setShowingName(`${el.Name}/${el.Gpan}`);
    }

    PortfolioController.getDetailedPortfolio(el, handleDetailedPortfolio, true);
  };

  return (
    <>
      <main id="main">
        <div className="content-wrapper">
          <div className="page-nav">
            <div className="container-fluid">
              <div className="row">
                <div className="col-lg-12">
                  <div className="page-header ms-2">
                    <h3 className="page-title">
                      <span className="page-title-icon bg-gradient-primary text-white me-2">
                        <span>
                          <FaChartLine size="23" />
                        </span>
                      </span>
                      Portfolio
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row  mt-5 shadow-search">
            <div className="col-12 col-md-4">
              <label htmlFor="applicant">
                <b>Applicant</b>
              </label>
              <Select
                onInputChange={(e) => setApplicant(e)}
                inputValue={applicant}
                options={nameOrPanList}
                value={nameOrPanValue}
                onChange={(e) => setNameOrPanValue(e)}
                isOptionDisabled={(data) => data.value.disabled}
              />
            </div>

            <div className="col-6 col-md-2 align-self-center mt-3">
              <button
                onClick={onShow}
                className="bg-gradient-primary text-white p-2 custom-button padding-btn exp-btn"
                disabled={!nameOrPanValue}
              >
                SHOW
              </button>
            </div>
            {/* <div className="col-6 align-self-center mt-3 text-end">
              <button
                onClick={() =>
                  PortfolioController.DownloadFamilyPortfolio(
                    familyPortfolio,
                    nameOrPanValue
                  )
                }
                className="btn btn-primary px-2 px-lg-3 fw-bold exp-btn"
                disabled={familyPortfolio.length < 1}
              >
                Export Excel
              </button>

              <button
                onClick={() =>
                  PortfolioController.downloadPDF(
                    familyPortfolio,
                    nameOrPanValue.value
                  )
                }
                className="btn btn-primary px-2 px-lg-3 fw-bold exp-btn"
                disabled={familyPortfolio.length < 1}
              >
                Export Portfolio Valuation
              </button>

              <button
                onClick={() =>
                  PortfolioController.downloadPDFSummary(
                    familyPortfolio,
                    nameOrPanValue.value
                  )
                }
                className="btn btn-primary px-2 px-lg-3 fw-bold exp-btn"
                disabled={familyPortfolio.length < 1}
              >
                Export Portfolio Summary
              </button>
            </div> */}
          </div>
          {familySnapshot && (
            <section className="upload-recm my-5 portfolio">
              <div className="container-fluid">
                <div className="row table-shadow bg-white">
                  <div className="col-md-4 px-4 pt-4 ">
                    <div className="row shadowc px-2 pt-3 pb-2 mb-4 bg-hero">
                      <div className="col-12 table-responsive ">
                        <table className="table">
                          <tbody>
                            <tr>
                              <th>Purchase Cost</th>
                              <th className="mw-3">:</th>
                              <td>{familySnapshot.Totalpurchase}</td>
                            </tr>
                            <tr>
                              <th>Market Value</th>
                              <th>:</th>
                              <td>{familySnapshot.Totalmarketvalue}</td>
                            </tr>
                            <tr>
                              <th>Day's Change</th>
                              <th>:</th>
                              <td>{familySnapshot.Totaldayschange} </td>
                            </tr>
                            <tr>
                              <th>Dividend</th>
                              <th>:</th>
                              <td>{familySnapshot.Dividend}</td>
                            </tr>
                            <tr>
                              <th>Gain/Loss</th>
                              <th>:</th>
                              <td>
                                {familySnapshot.Gainloss}
                                <span>
                                  <FaArrowUp className="text-success" />
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <th>CAGR(%)</th>
                              <th>:</th>
                              <td>{familySnapshot.Finalcagr}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-8 p-4">
                    <div className="row shadowc py-3  bg-hero ">
                      <div className="col-12 table-responsive vertical-scroll">
                        <table className="table ">
                          <thead className="sticky bg-white">
                            <tr>
                              <th>
                                <span className="ms-2">Name</span>
                              </th>
                              <th>Purchase Cost</th>
                              <th>Market Value</th>
                              <th>Gain/Loss</th>
                              <th>CAGR(%)</th>
                            </tr>
                          </thead>
                          <tbody>
                            {familyPortfolio.length > 0 &&
                              familyPortfolio.map((el, i) => {
                                return (
                                  <tr key={i}>
                                    <td>
                                      <a
                                        // href="#"
                                        className="ms-2 text-primary"
                                        onClick={() =>
                                          loadPortfolioDetailed(el)
                                        }
                                      >
                                        {el.Name}
                                      </a>
                                    </td>
                                    <td>{el.Totalpurchase}</td>
                                    <td>{el.TotalMarketValue}</td>
                                    <td>
                                      {el.Gainloss}
                                      <span>
                                        <FaArrowUp className="text-success" />
                                      </span>
                                    </td>
                                    <td>{el.Cagr}</td>
                                  </tr>
                                );
                              })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  <hr />
                  <span>
                    <b>{showingName}</b>
                  </span>
                  <div className="col-12 portfolio port-vertical ">
                    <>
                      <div className="table-responsive port-height">
                        <table className="table table-striped table-bordered port-tw">
                          <tr className="position-sticky top-0 bg-gradient-primary text-white">
                            <th className="sn">Scheme/Company</th>
                            <th>Details</th>
                            <th>Folio</th>
                            <th>Balance Units</th>
                            <th>Purchase</th>
                            <th>Current NAV</th>
                            <th>Current Value</th>
                            <th>Gain/Loss</th>
                            <th>Days</th>
                            <th>Abs Return%</th>
                            <th>CAGR %</th>
                          </tr>
                          {equityWisedData.length > 0 && (
                            <>
                              <tr>
                                <th colSpan={10} className="text-start">
                                  <span className="text-b">Equity</span>
                                </th>
                              </tr>
                              {equityWisedData.map((el, i) => {
                                return (
                                  <tr key={i}>
                                    <td>{el.scheme}</td>
                                    <td>{el.scheme_name}</td>
                                    <td>{el.folio}</td>
                                    <td>{el.unit}</td>
                                    <td>{el.purchase}</td>
                                    <td>{el.cnav}</td>
                                    <td>{el.currentvalue}</td>
                                    <td>{el.gain_loss}</td>
                                    <td>{el.days}</td>
                                    <td>{el.absolute}</td>
                                    <td>{el.finalcagr}</td>
                                  </tr>
                                );
                              })}
                              <tr>
                                <th>
                                  <b>
                                    <span className="ms-2">Total</span>
                                  </b>
                                </th>
                                <th></th>
                                <th></th>
                                <th></th>
                                <th>
                                  <span className="">
                                    <b>
                                      <span className="pe-1">&#8377;</span>
                                      {equityTotal.purchase.toFixed(2)}
                                    </b>
                                  </span>
                                </th>

                                <th></th>
                                <th>
                                  <span>
                                    <b>
                                      <span>&#8377;</span>
                                      {equityTotal.marketValue.toFixed(2)}
                                    </b>
                                  </span>
                                </th>
                                <th>
                                  <span>
                                    <b>
                                      <span>&#8377;</span>
                                      {equityTotal.gainLoss.toFixed(2)}
                                    </b>
                                    <span>
                                      {parseInt(equityTotal.gainLoss) > 0 ? (
                                        <FaArrowUp className="text-success" />
                                      ) : (
                                        <FaArrowDown className="text-danger" />
                                      )}
                                    </span>
                                  </span>
                                </th>
                                <th></th>
                                <th></th>
                                <th></th>
                              </tr>
                            </>
                          )}

                          {debtWisedData.length > 0 && (
                            <>
                              <tr>
                                <th colSpan={10} className="text-start">
                                  <span className="text-b ">Debt</span>
                                </th>
                              </tr>

                              {debtWisedData.map((el) => {
                                return (
                                  <tr>
                                    <td>{el.scheme}</td>
                                    <td>{el.scheme_name}</td>
                                    <td>{el.folio}</td>
                                    <td>{el.unit}</td>
                                    <td>{el.purchase}</td>
                                    <td>{el.cnav}</td>
                                    <td>{el.currentvalue}</td>
                                    <td>{el.gain_loss}</td>
                                    <td>{el.days}</td>
                                    <td>{el.absolute}</td>
                                    <td>{el.finalcagr}</td>
                                  </tr>
                                );
                              })}

                              <tr>
                                <th>
                                  <b>
                                    <span className="ms-2">Total</span>
                                  </b>
                                </th>
                                <th></th>
                                <th></th>
                                <th></th>
                                <th>
                                  <span>
                                    <b>
                                      <span>&#8377;</span>
                                      {debtTotal.purchase.toFixed(2)}
                                    </b>
                                  </span>
                                </th>

                                <th></th>
                                <th>
                                  <span>
                                    <b>
                                      <span>&#8377;</span>
                                      {debtTotal.marketValue.toFixed(2)}
                                    </b>
                                  </span>
                                </th>
                                <th>
                                  <span>
                                    <b>
                                      <span>&#8377;</span>
                                      {debtTotal.gainLoss.toFixed(2)}
                                    </b>
                                    <span>
                                      {parseInt(debtTotal.gainLoss) > 0 ? (
                                        <FaArrowUp className="text-success" />
                                      ) : (
                                        <FaArrowDown className="text-danger" />
                                      )}
                                    </span>
                                  </span>
                                </th>
                                <th></th>
                                <th></th>
                                <th></th>
                              </tr>
                            </>
                          )}

                          {otherWisedData.length > 0 && (
                            <>
                              <tr>
                                <th colSpan={10} className="text-start">
                                  <span className="text-b ">Other</span>
                                </th>
                              </tr>
                              {otherWisedData.map((el) => {
                                return (
                                  <tr>
                                    <td>{el.scheme}</td>
                                    <td>{el.scheme_name}</td>
                                    <td>{el.folio}</td>
                                    <td>{el.unit}</td>
                                    <td>{el.purchase}</td>
                                    <td>{el.cnav}</td>
                                    <td>{el.currentvalue}</td>
                                    <td>{el.gain_loss}</td>
                                    <td>{el.days}</td>
                                    <td>{el.absolute}</td>
                                    <td>{el.finalcagr}</td>
                                  </tr>
                                );
                              })}

                              <tr>
                                <th>
                                  <span className="ms-2">
                                    <b>Total</b>
                                  </span>
                                </th>
                                <th></th>
                                <th></th>
                                <th></th>
                                <th>
                                  <span className="">
                                    <b>
                                      <span className="pe-1">&#8377;</span>
                                      {otherTotal.purchase.toFixed(2)}
                                    </b>
                                  </span>
                                </th>

                                <th></th>
                                <th>
                                  <span>
                                    <b>
                                      <span>&#8377;</span>
                                      {otherTotal.marketValue.toFixed(2)}
                                    </b>
                                  </span>
                                </th>
                                <th>
                                  <span>
                                    <b>
                                      <span>&#8377;</span>
                                      {otherTotal.gainLoss.toFixed(2)}
                                    </b>
                                    <span>
                                      {parseInt(otherTotal.gainLoss) > 0 ? (
                                        <FaArrowUp className="text-success" />
                                      ) : (
                                        <FaArrowDown className="text-danger" />
                                      )}
                                    </span>
                                  </span>
                                </th>
                                <th></th>
                                <th></th>
                                <th></th>
                              </tr>
                            </>
                          )}
                        </table>
                      </div>
                    </>
                  </div>
                </div>
                <div className="row shadowc px-2 pt-3 pb-2 mt-4 bg-white">
                  <div className="col-12">
                    <div className="table-responsive">
                      <table className="table">
                        <tbody>
                          <tr className="bg-gradient-primary text-white">
                            <th>
                              <span className="ms-2"></span>
                            </th>
                            <th>
                              <b>Purchase</b>
                            </th>
                            <th>
                              <b>Market Value</b>
                            </th>
                            <th>
                              <b> Gain/Loss</b>
                            </th>
                            <th>
                              <b>Cagr Value</b>
                            </th>
                          </tr>
                        </tbody>
                        <tr className="">
                          <th>
                            <span className="ms-2 fw-bold">Grand Total</span>
                          </th>
                          <th>
                            <b>
                              <span>&#8377;</span>
                              {portfolioTotal.totalPurchase}
                            </b>
                          </th>
                          <th>
                            <b>
                              <span className="pe-2">&#8377;</span>
                              {portfolioTotal.totalMarketValue}
                            </b>
                          </th>
                          <th>
                            <b>
                              <span>&#8377;</span> {portfolioTotal.gainLoss}
                            </b>
                            <span>
                              {parseInt(portfolioTotal.gainLoss) > 0 ? (
                                <FaArrowUp className="text-success" />
                              ) : (
                                <FaArrowDown className="text-danger" />
                              )}
                            </span>
                          </th>

                          <th>
                            <b>{portfolioTotal.cagr}</b>
                          </th>
                        </tr>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
};
export default Portfolio;
