import React, { useEffect, useState } from "react";
import { FaChartLine } from "react-icons/fa";
import { MDBDataTable } from "mdbreact";
import {
  columns,
  PortfolioDetailReport,
} from "../portfolio/portfolio-details-report";

const tableData = {
  columns,
  rows: [],
};

const Portfolio_Detail_Report = () => {
  const [cNav, setCNav] = useState("");
  const [folioData, setFolioData] = useState("");
  const [transactionData, setTransactionData] = useState(tableData);
  const [amount, setAmount] = useState("");
  const [totalUnits, setTotalUnits] = useState(0);
  const state = JSON.parse(sessionStorage.getItem("portfolio"));

  useEffect(() => {
    PortfolioDetailReport.getPortfolioTransactionDetail(
      state,
      setAllStatesValue
    );
  }, []);

  const setAllStatesValue = ({
    totalUnits,
    amount,
    data: { cnav, foliodata, transactiondata: data },
  }) => {
    setCNav(cnav);
    setFolioData(foliodata);
    setTransactionData({ ...transactionData, rows: data });
    setAmount(amount);
    setTotalUnits(totalUnits);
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
                      Portfolio Detail Report
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row  mt-5 shadow-search p-report">
            <div className="col-12 table-responsive">
              <table className="table table-bordered mb-0">
                <tr>
                  <th className="min-10">Name</th>
                  <td className="min-10">{folioData.name}</td>
                  <th className="min-10">Folio Number</th>
                  <td className="min-10">{folioData.folio}</td>
                </tr>
                <tr>
                  <th>Scheme Name</th>
                  <td>{folioData.scheme}</td>
                  <th>MOH</th>
                  <td>{folioData.moh}</td>
                </tr>
                <tr>
                  <th>Nominee</th>
                  <td>{folioData.nominee}</td>
                  <th>Bank</th>
                  <td>{folioData.bank}</td>
                </tr>
              </table>
            </div>
          </div>
          <section className="upload-recm my-5 portfolio">
            <div className="container-fluid">
              <div className="row table-shadow bg-white  px-3 py-3">
                <div className="col-12">
                  <MDBDataTable
                    data={transactionData}
                    pagesAmount={50}
                    entries={100}
                  />
                </div>
              </div>
            </div>

            <div className="table-responsive portfolio3">
              <table className="table">
                <tbody>
                  <tr className="bg-total">
                    <th className="ps-3">Current Value</th>
                    <th></th>

                    <th>{amount}</th>
                    <th>{cNav.navrs}</th>
                    <th>{totalUnits}</th>
                    <th></th>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </>
  );
};
export default Portfolio_Detail_Report;
