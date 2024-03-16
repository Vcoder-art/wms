import React, { useState } from "react";
import { FaArrowUp, FaChartLine } from "react-icons/fa";
import { MDBDataTable } from "mdbreact";
import { columns, PortfolioController } from "../portfolio";

const data = {
  columns,
  rows: [],
};

const Portfolio = () => {
  const [applicant, setApplicant] = useState("");
  const [familySnapshot, setFamilySnapshot] = useState("");
  const [familyPortfolio, setFamilyPortfolio] = useState([]);
  const [detailedPortfolio, setDetailedPortfolio] = useState(data);

  const onShow = () => {
    PortfolioController.getFamilySnapshot(setFamilySnapshot);
    PortfolioController.getFamilyPortfolio(setFamilyPortfolio);
    PortfolioController.getDetailedPortfolio(handleDetailedPortfolio);
  };

  const handleDetailedPortfolio = (data) => {
    setDetailedPortfolio({ ...detailedPortfolio, rows: data });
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
              <input
                type="text"
                className="form-control"
                value={applicant}
                onChange={(e) => setApplicant(e.target.value)}
              />
            </div>
            <div className="col-12 col-md-4 mt-lg-0 mt-3">
              <label htmlFor="applicant">
                <b>Category</b>
              </label>
              <select class="form-select" aria-label="Default select example">
                <option selected>All</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
              </select>
            </div>
            <div className="col-12 col-md-2 align-self-center mt-4">
              <button
                onClick={onShow}
                className="bg-gradient-primary text-white p-2 custom-button padding-btn "
              >
                SHOW
              </button>
            </div>
          </div>
          {familySnapshot && (
            <section className="upload-recm my-5 portfolio">
              <div className="container-fluid">
                <div className="row table-shadow bg-white">
                  <div className="col-md-4 px-4 pt-4 ">
                    <div className="row shadowc px-2 pt-3 pb-2 mb-4 bg-hero">
                      <div className="col-12 table-responsive ">
                        <table className="table table-bordered">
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
                            <td>{familySnapshot.Finaldays}</td>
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
                                      <a href="#">{el.Name}</a>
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
                  <div className="col-12 ">
                    <MDBDataTable
                      data={detailedPortfolio}
                      tableFoot={false}
                      responsive
                    />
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
