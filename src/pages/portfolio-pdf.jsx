import logo from "../assets/img/logo/logo.webp";
import PortfolioChart from "./portfolio-chart";
// import { PortfolioController } from "../portfolio"
// import { useEffect, useState } from "react"

function PortfolioPDF({
  familySnapshot,
  familyPortfolio,
  portfolioData,
  headerDetails,
}) {
  return (
    <>
      `
      <style>
        {`    body {
    font-family: 'Poppins', sans-serif;
    }
    .custom-shodow {
    box-shadow: rgba(0, 0, 0, 0.02) 0px 1px 3px 0px, rgba(27, 31, 35, 0.15) 0px 0px 0px 1px;
    padding: 30px;
    border-radius: 8px;
    background-color:#fff;
    margin-bottom:4em;
    }
    .bg-color {
    background: #F06D70;
    margin: 20px 0;
    }
    .heading h2 {
    margin-top: 0px;
    margin-bottom: 0px;
    font-size: 24px;
    padding: 8px 0;
    color: #000;
    }
    .pt-30 {
    padding-top: 30px;
    }
    .pb-20 {
    padding-bottom: 20px;
    }
    .pl-12 {
    padding-left: 12px !important;
    }
    /* .bg-img {
    background-image: url('bg-img2.jpg');
    background-position: center;
    background-size: 80%;
    }  */
    .btn {
    padding: 10px 40px;
    font-size: 14px;
    font-weight: 600;
    border-radius: 16px;
    background: #F06D70;
    box-shadow: rgb(0 0 0 / 35%) 0px 5px 15px;
    border: none;
    color: #fff;
    }
    .btn.focus,
    .btn:focus,
    .btn:hover {
    color: #fff !important;
    text-decoration: none;
    box-shadow: rgb(0 0 0 / 35%) 0px 5px 15px !important;
    }
    @media only screen and (max-width: 768px) {
    .personalHeading {
    color: red;
    font-size: 18px !important;
    }
    .fs-12 {
    font-size: 12px !important;
    }
    /* .center {
    position: inherit;
    top: 0;
    left: 0;
    transform: translate(0%, 0%);
    } */
    }
    .wd-352 {
    width: 352px;
    font-size: 17px;
    }
    .wd-230 {
    width: 250px;
    font-size: 17px;
    }
    .d-justify {
    display: flex;
    justify-content: space-between;
    }
    .wd-100 {
    width: 100px;
    font-weight: 600;
    }
    .bb-0 {
    border-bottom: 0px solid #000 !important;
    }
    .review {
    background: #f06d70;
    padding: 20px;
    border-radius: 8px;
    }
    .review table {
    color: #fff !important;
    }
    .review-2 {
    background: #fff;
    padding: 20px;
    border-radius: 8px;
    }
    .review-2 table {
    color: #000 !important;
    }
    .bold {
    font-weight: bold;
    }
    .wd-254 {
    width: 254px;
    }
    .line-border {
    border: 2px solid #de7072;
    border-style: dotted;
    border-radius: 12px;
    padding: 32px 32px 32px 32px;
    }
    .table-bordered td,
    .table-bordered th {
    border-bottom: 1px solid #000;
    }
    .table-striped tbody th {
    /* background-color: #ffe4cf; */
    color: #cf3031;
    }
    .sign p {
    font-size: 12px;
    font-weight: 500;
    margin-bottom: 0;
    }
    .table-striped tbody tr:nth-of-type(odd) {
    background-color: transparent;
    }
    .mx-wd-80 {
    max-width: 80% !important;
    }
    .fs-12 {
    font-size: 12px;
    }
    .mx-wd-40 {
    max-width: 40px;
    padding-right: 12px;
    }
    .table td,
    .table th {
    padding: 0.35rem;
    text-align: center;
    font-size: 14px;
    }
    .letter {
    letter-spacing: 0.6px;
    }
    .mx-20 {
    max-width: 22em;
    }
    li {
    text-align: justify;
    }
    .left-add div {
    font-size: 14px;
    }
    .total th,
    .text-blue {
    color: #3e4095 !important;
    
    }
    th
    {
    font-weight:600!important;
    }
    b
    {
     font-weight:600!important;
    }
    .row {
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    margin-right: -15px;
    margin-left: -15px;
    }
    .col-md-5 {
    -ms-flex: 0 0 41.666667%;
    flex: 0 0 41.666667%;
    max-width: 41.666667%;
    }
    .col-md-4 {
    -ms-flex: 0 0 33.333333%;
    flex: 0 0 33.333333%;
    max-width: 33.333333%;
    }
    .col-md-3 {
    -ms-flex: 0 0 25%;
    flex: 0 0 25%;
    max-width: 25%;
    }
    .text-black {
    color: #000 !important;
    }
    .mutual .name {
    font-size: 15px;
    font-weight: 500 !important;
    }
    .mutual th {
    font-size: 14px;
    }
    .footer-h p {
    font-size: 14px;
    text-align: justify;
    margin-bottom: 0px;
    }
    .box-1,.box-2, .box-3,.box-4
    {
    width: 30px;
    height: 10px;
    
    content: '';
  margin-top: 8px;
   position:absolute;
    }
   .box-1
   {
background: #0088FE;
   }
.box-2
   {
background: #00C49F;
   }
.box-3
   {
background: #FFBB28;
   }
.box-4
   {
background:#ff8042;
   }
    
    `}
      </style>
      <section className=" py-5" id="run">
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
              <div className="row">
                <div className="col-md-5 text-start heading left-add">
                  <h6 className="personalHeading">
                    <b>{headerDetails?.name}</b>{" "}
                  </h6>
                  <div>{headerDetails?.pan}</div>
                  <div>{headerDetails?.address?.ADDRESS}</div>
                  <div>{headerDetails?.address?.EMAIL}</div>
                  <div>{headerDetails?.address?.MOBILE}</div>
                </div>
                <div className="col-md-5">
                  <h6>
                    <b>Portfolio Valuation</b>
                  </h6>
                  <p>{headerDetails.asondate}</p>
                </div>
                <div className="col-md-2 left-add">
                  <h6 className="personalHeading">
                    <b>Relationship Manager </b>{" "}
                  </h6>
                  <div>{headerDetails?.rm?.RM}</div>
                  <div>{headerDetails?.rm?.EMAIL}</div>
                  <div>{headerDetails?.rm?.MOBILE}</div>
                </div>
              </div>
              <hr />
              <div className="row justify-content-center">
                <div className="col-4 ">
                  <PortfolioChart familySnapshot={familySnapshot} />
                </div>
                <div className="col-4 align-self-center">
                  <div className="box1-main">
                    <span className="box-1"></span>
                    <span className="ms-5">
                      <b>Debt : </b> ({Number(familySnapshot.debtPercentFinal)}
                      %)
                    </span>
                  </div>
                  <div className="box2-main mt-2">
                    <span className="box-2"></span>
                    <span className="ms-5">
                      <b>Equity : </b>(
                      {Number(familySnapshot.equityPercentFinal)}%){" "}
                    </span>
                  </div>
                  <div className="box3-main mt-2">
                    <span className="box-3"></span>
                    <span className="ms-5">
                      <b>gold : </b>({Number(familySnapshot.goldPercentFinal)}%)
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

                    {familyPortfolio.map((el, i) => (
                      <tr key={i}>
                        <td>{el.Name}</td>
                        <td>{el.Totalpurchase}</td>
                        <td>{el.TotalMarketValue}</td>
                        <td>{el.absoluteReturn ? el.absoluteReturn : 0}</td>
                        <td>{el.Cagr}</td>
                        <td>{el.Gainloss}</td>
                        <td>{el.days}</td>
                      </tr>
                    ))}
                    <tr className="total">
                      <th>Total</th>
                      <th>{familySnapshot.Totalpurchase}</th>
                      <th>{familySnapshot.Totalmarketvalue}</th>
                      <th>{familySnapshot.absoluteReturn}</th>
                      <th>{familySnapshot.Finalcagr}</th>
                      <th>{familySnapshot.Gainloss}</th>
                      <th>{familySnapshot.Finaldays}</th>
                    </tr>
                  </tbody>
                </table>
              </div>
              {/* <div className="pg-response   mb-5">
                            <table className="table table-bordered table-striped  ">
                                <tbody>
                                    <tr>
                                        <th colspan="6" className="text-center text-black">Mutual Fund Allocation by Fund</th>
                                    </tr>
                                    <tr>
                                        <th>Fund</th>
                                        <th>Purchase Value</th>
                                        <th>Current Value</th>
                                        <th>Absolute Return (%)</th>
                                        <th>CAGR (%)</th>
                                        <th>Allocation (%)</th>
                                    </tr>
                                    <tr>
                                        <td>lorem ipsum</td>
                                        <td>50000</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                    </tr>
                                    <tr>
                                        <td>lorem ipsum</td>
                                        <td>50000</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                    </tr>
                                    <tr>
                                        <td>lorem ipsum</td>
                                        <td>50000</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                    </tr>
                                    <tr>
                                        <td>lorem ipsum</td>
                                        <td>50000</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                    </tr>
                                    <tr>
                                        <td>lorem ipsum</td>
                                        <td>50000</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                    </tr>
                                    <tr className="total">
                                        <th>Total</th>
                                        <th>5,00,000</th>
                                        <th>4,50,000</th>
                                        <th>81.94</th>
                                        <th>90</th>
                                        <th>100</th>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div className="pg-response   mb-5">
                            <table className="table table-bordered table-striped  ">
                                <tbody>
                                    <tr>
                                        <th colspan="6" className="text-center text-black">Mutual Fund Allocation by Scheme</th>
                                    </tr>
                                    <tr>
                                        <th>Scheme</th>
                                        <th>Purchase Value</th>
                                        <th>Current Value</th>
                                        <th>Absolute Return (%)</th>
                                        <th>CAGR (%)</th>
                                        <th>Allocation (%)</th>
                                    </tr>
                                    <tr>
                                        <td>lorem ipsum</td>
                                        <td>50000</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                    </tr>
                                    <tr>
                                        <td>lorem ipsum</td>
                                        <td>50000</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                    </tr>
                                    <tr>
                                        <td>lorem ipsum</td>
                                        <td>50000</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                    </tr>
                                    <tr>
                                        <td>lorem ipsum</td>
                                        <td>50000</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                    </tr>
                                    <tr>
                                        <td>lorem ipsum</td>
                                        <td>50000</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                    </tr>
                                    <tr className="total">
                                        <th>Total</th>
                                        <th>5,00,000</th>
                                        <th>4,50,000</th>
                                        <th>81.94</th>
                                        <th>90</th>
                                        <th>100</th>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div className="pg-response   mb-5">
                            <table className="table table-bordered table-striped  ">
                                <tbody>
                                    <tr>
                                        <th colspan="6" className="text-center text-black">Mutual Fund Allocation by Sub
                                            Category
                                        </th>
                                    </tr>
                                    <tr>
                                        <th>Sub Category</th>
                                        <th>Purchase Value</th>
                                        <th>Current Value</th>
                                        <th>Absolute Return (%)</th>
                                        <th>CAGR (%)</th>
                                        <th>Allocation (%)</th>
                                    </tr>
                                    <tr>
                                        <td>lorem ipsum</td>
                                        <td>50000</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                    </tr>
                                    <tr>
                                        <td>lorem ipsum</td>
                                        <td>50000</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                    </tr>
                                    <tr>
                                        <td>lorem ipsum</td>
                                        <td>50000</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                    </tr>
                                    <tr>
                                        <td>lorem ipsum</td>
                                        <td>50000</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                    </tr>
                                    <tr>
                                        <td>lorem ipsum</td>
                                        <td>50000</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                    </tr>
                                    <tr className="total">
                                        <th>Total</th>
                                        <th>5,00,000</th>
                                        <th>4,50,000</th>
                                        <th>81.94</th>
                                        <th>90</th>
                                        <th>100</th>
                                    </tr>
                                </tbody>
                            </table>
                        </div> */}
              <div className="pg-response   mb-5">
                <table className="table table-bordered table-striped  mutual">
                  <tbody>
                    <tr>
                      <th colspan="11" className="text-center text-black">
                        Mutual Fund
                      </th>
                    </tr>
                    <tr>
                      <th style={{ minWidth: "120px" }}>Purchase Date</th>
                      <th>Transaction Type</th>
                      <th>Balance Units</th>
                      <th>Purchase NAV</th>
                      <th>Purchase Value</th>
                      <th>Current Value</th>
                      <th>Gain </th>
                      <th style={{ minWidth: "80px" }}>Abs Ret (%)</th>
                      <th>Holding Days</th>
                      <th>CAGR (%)</th>
                    </tr>

                    {portfolioData &&
                      portfolioData.map((data, i) => {
                        return (
                          <>
                            <tr key={i}>
                              <td
                                colspan="11"
                                className="text-start name text-blue"
                              >
                                {data.name} (PAN : {data.pan})
                              </td>
                            </tr>

                            {data.equity.length > 0 && (
                              <tr>
                                <th colspan="11" className="text-start name ">
                                  Equity
                                </th>
                              </tr>
                            )}

                            {data.equity.length > 0 &&
                              data.equity.map((el, i) => {
                                return (
                                  <>
                                    <tr key={i}>
                                      <td
                                        colspan="11"
                                        className="text-start name "
                                      >
                                        <p
                                          className="mb-0"
                                          style={{ color: "blue" }}
                                        >
                                          {el.SCHEME} [{el.FOLIO}]
                                        </p>
                                        <span className="ml-2">
                                          Current NAV:
                                          {el.NAV}{" "}
                                        </span>
                                        <span className="ml-2">
                                          Balance Units: {el.UNITS}
                                        </span>
                                      </td>
                                    </tr>

                                    {el.fifoResult10.map((el, i) => (
                                      <tr key={i}>
                                        <td>{el.purchasedate}</td>
                                        <td>{el.trxtype}</td>
                                        <td>{el.balanceunit}</td>
                                        <td>{el.nav}</td>
                                        <td>{el.purchase}</td>
                                        <td>{el.marketvalue}</td>
                                        <td>{el.gain}</td>
                                        <td>{el.balabsreturn}</td>
                                        <td>{el.dayscalculated}</td>
                                        <td>{el.balcagr}</td>
                                      </tr>
                                    ))}

                                    <tr className="total">
                                      <th>Scheme Total</th>
                                      <th></th>
                                      <th></th>
                                      <th></th>
                                      <th>{el.purchase}</th>
                                      <th>{el.currentvalue}</th>
                                      <th>{el.gain}</th>
                                      <th>{el.absolute}</th>
                                      <th>{el.days}</th>
                                      <th>{el.finalcagr}</th>
                                    </tr>
                                  </>
                                );
                              })}

                            {data.equity.length > 0 && (
                              <tr className="total">
                                <th>Equity Total</th>
                                <th></th>
                                <th></th>
                                <th></th>
                                <th>{data.totalequity.purchase}</th>
                                <th>{data.totalequity.currentvalue}</th>
                                <th>{data.totalequity.gain}</th>
                                <th>{data.totalequity.absolute}</th>
                                <th>{data.totalequity.days}</th>
                                <th>{data.totalequity.cagr}</th>
                              </tr>
                            )}

                            {data.debt.length > 0 && (
                              <tr>
                                <th colspan="11" className="text-start name ">
                                  Debt
                                </th>
                              </tr>
                            )}

                            {data.debt.length > 0 &&
                              data.debt.map((el, i) => {
                                return (
                                  <>
                                    <tr key={i}>
                                      <td
                                        colspan="11"
                                        className="text-start name "
                                      >
                                        <p
                                          className="mb-0"
                                          style={{ color: "blue" }}
                                        >
                                          {el.SCHEME} [{el.FOLIO}]
                                        </p>
                                        <span className="ml-2">
                                          {" "}
                                          Current NAV:
                                          {el.NAV}{" "}
                                        </span>
                                        <span className="ml-2">
                                          {" "}
                                          Balance Units: {el.UNITS}
                                        </span>
                                      </td>
                                    </tr>

                                    {el.fifoResult10.map((el, i) => (
                                      <tr key={i}>
                                        <td>{el.purchasedate}</td>
                                        <td>{el.trxtype}</td>
                                        <td>{el.balanceunit}</td>
                                        <td>{el.nav}</td>
                                        <td>{el.purchase}</td>
                                        <td>{el.marketvalue}</td>
                                        <td>{el.gain}</td>
                                        <td>{el.balabsreturn}</td>
                                        <td>{el.dayscalculated}</td>
                                        <td>{el.balcagr}</td>
                                      </tr>
                                    ))}

                                    <tr className="total">
                                      <th>Scheme Total</th>
                                      <th></th>
                                      <th></th>
                                      <th></th>
                                      <th>{el.purchase}</th>
                                      <th>{el.currentvalue}</th>
                                      <th>{el.gain}</th>
                                      <th>{el.absolute}</th>
                                      <th>{el.days}</th>
                                      <th>{el.finalcagr}</th>
                                    </tr>
                                  </>
                                );
                              })}

                            {data.debt.length > 0 && (
                              <tr className="total">
                                <th>Debt Total</th>
                                <th></th>
                                <th></th>
                                <th></th>
                                <th>{data.totaldebt.purchase}</th>
                                <th>{data.totaldebt.currentvalue}</th>
                                <th>{data.totaldebt.gain}</th>
                                <th>{data.totaldebt.absolute}</th>
                                <th>{data.totaldebt.days}</th>
                                <th>{data.totaldebt.cagr}</th>
                              </tr>
                            )}

                            {data.clientTotal && (
                              <tr className="total">
                                <th>({data.name}) Total</th>
                                <th></th>
                                <th></th>
                                <th></th>
                                <th>{data.clientTotal.Totalpurchase}</th>
                                <th>{data.clientTotal.TotalMarketValue}</th>
                                <th>{data.clientTotal.Gainloss}</th>
                                <th>{data.clientTotal.Absolute}</th>
                                <th>{data.clientTotal.days}</th>
                                <th>{data.clientTotal.Cagr}</th>
                              </tr>
                            )}
                          </>
                        );
                      })}
                    {headerDetails?.grandTotal && (
                      <tr className="total">
                        <th>Grand Total</th>
                        <th></th>
                        <th></th>
                        <th></th>
                        <th>{headerDetails.grandTotal.Totalpurchase}</th>
                        <th>{headerDetails.grandTotal.Totalmarketvalue}</th>
                        <th>{headerDetails.grandTotal.Gainloss}</th>
                        <th>{headerDetails.grandTotal.Absolute}</th>
                        <th>{headerDetails.grandTotal.Finaldays}</th>
                        <th>{headerDetails.grandTotal.Finalcagr}</th>
                      </tr>
                    )}

                    {/* 
                                    <tr>
                                        <td>07-04-2021</td>
                                        <td>Switch In</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                    </tr>
                                    <tr>
                                        <td>07-04-2021</td>
                                        <td>Switch In</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                    </tr>
                                    <tr>
                                        <td>07-04-2021</td>
                                        <td>SIP</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                    </tr>
                                    <tr>
                                        <td>07-04-2021</td>
                                        <td>SIP</td>
                                        <td>4896</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                        <td>25.55</td>
                                        <td>96</td>
                                        <td>15.9</td>
                                    </tr>
                                    <tr className="total">
                                        <th colspan="2">Scheme Total </th>
                                        <th></th>
                                        <th></th>
                                        <th>1,67,519.67</th>
                                        <th>2,46,202.40</th>
                                        <th>0.00</th>
                                        <th>78,682.73</th>
                                        <th>46.97</th>
                                        <th>771</th>
                                        <th>20.00</th>
                                    </tr> */}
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
    </>
  );
}

export default PortfolioPDF;
