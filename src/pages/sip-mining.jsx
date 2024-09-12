import React, { useEffect, useState } from "react";
import { TbReportAnalytics } from "react-icons/tb";
import { MDBDataTable } from "mdbreact";
import { currentDate } from "../transaction";
import { SIPMiningCtrl } from "../sip-mining/sip-mining";
import { data } from "../sip-mining/table-columns";
import {ExcelDownloader} from "../uploader/excel-downloader"

export default function SipMining() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [apiType, setApiType] = useState("");
  const [trxType, setTrxType] = useState("");
  const [sipMiningData, setSIPMiningData] = useState(data);

  useEffect(() => {
    const date = new Date();
    if (apiType == "due") {
      date.setMonth(date.getMonth() + 1);
      setFromDate(currentDate);
      setToDate(date.toISOString().split("T")[0]);
    } else if (apiType == "expiry") {
      date.setMonth(date.getMonth() - 1);
      setFromDate(date.toISOString().split("T")[0]);
      setToDate(currentDate);
    }
  }, [apiType]);

  const onSubmit = () => {
    SIPMiningCtrl.getSipMiningData(
      {
        startDate: fromDate,
        endDate: toDate,
        type: apiType,
        trtype: trxType,
      },
      dataSetter
    );
  };

  const dataSetter = (res) => {
    setSIPMiningData({ ...data, rows: res });
    window.scrollTo(0,350)     
  
  };

  const typeChangeHandler = (e) => {
    setApiType(e.target.value);
  };

  const trxChangeHandler = (e) => {
    setTrxType(e.target.value);
  };

  const renderFromDateOrToDate = () => {
    if (apiType == "due" || apiType == "expiry") return true;
    else return false;
  };

  return (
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
                        <TbReportAnalytics size="23" />
                      </span>
                    </span>
                    SIP Mining
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section>
          <div className="container-fluid ">
            <div className="row  mt-2 shadow-search">
              <label>
                <b>Modes </b>
              </label>
              <div className="col-10 d-flex mt-2 pt-1 justify-content-around">
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    value={"current"}
                    onChange={typeChangeHandler}
                    name="flexRadioDefault"
                    id="current"
                  />
                  <label class="form-check-label" for="current">
                    Currently Running
                  </label>
                </div>
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    name="flexRadioDefault"
                    id="premature"
                    value="premature"
                    onChange={typeChangeHandler}
                  />
                  <label class="form-check-label" for="premature">
                    Prematurely Terminated
                  </label>
                </div>
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    name="flexRadioDefault"
                    id="due"
                    value="due"
                    onChange={typeChangeHandler}
                  />
                  <label class="form-check-label" for="due">
                    Due for Maturity
                  </label>
                </div>
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    name="flexRadioDefault"
                    id="expiry"
                    value="expiry"
                    onChange={typeChangeHandler}
                  />
                  <label class="form-check-label" for="expiry">
                    Expired
                  </label>
                </div>
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    name="flexRadioDefault"
                    value="all"
                    onChange={typeChangeHandler}
                    id="all"
                  />
                  <label class="form-check-label" for="all">
                    All
                  </label>
                </div>
              </div>

              <label className="mt-3">
                <b>Type</b>
              </label>
              <div className="col-4 d-flex mt-2 pt-1 justify-content-around">
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    value={"SIP"}
                    onChange={trxChangeHandler}
                    name="flexRadioDefault1"
                    id=" SIP"
                  />
                  <label class="form-check-label" for=" SIP">
                    SIP
                  </label>
                </div>
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    name="flexRadioDefault1"
                    id="STP"
                    value="STP"
                    onChange={trxChangeHandler}
                  />
                  <label class="form-check-label" for="STP">
                    STP
                  </label>
                </div>
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    name="flexRadioDefault1"
                    id="SWP"
                    value="SWP"
                    onChange={trxChangeHandler}
                  />
                  <label class="form-check-label" for="SWP">
                    SWP
                  </label>
                </div>
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    name="flexRadioDefault1"
                    id="ALL"
                    value="ALL"
                    onChange={trxChangeHandler}
                  />
                  <label class="form-check-label" for="ALL">
                    ALL
                  </label>
                </div>
              </div>

              <div className="col-12 align-self-center mt-4">
                <button
                  onClick={onSubmit}
                  disabled={!apiType || !trxType}
                  // className="bg-gradient-primary text-white p-2 custom-button padding-btn "
                  className="btn btn-primary"
                >
                  Submit
                </button>
              </div>
            </div>

            {renderFromDateOrToDate() && (
              <div className="row  mt-2 shadow-search">
                <div className="col-12 col-md-4">
                  <label htmlFor="applicant">
                    <b>From</b>
                  </label>
                  <input
                    type="date"
                    className="form-control"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    name="date"
                    id=""
                  />
                </div>

                <div className="col-12 col-md-4">
                  <label htmlFor="applicant">
                    <b>To</b>
                  </label>
                  <input
                    type="date"
                    className="form-control"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    name="date"
                    id=""
                  />
                </div>
              </div>
            )}
          </div>
        </section>
        
          <section className="upload-recm my-5 h-500px">
           
          {sipMiningData.rows.length > 0 ? (
            
            <div className="container-fluid">
               <button className="btn btn-primary" onClick={()=>ExcelDownloader.ExportToExcel(sipMiningData.rows)}>Export Excel</button>
              <div className="row">
                <div className="col-md-12 bg-white p-lg-5 p-4 table-shadow mb-5">
                  <MDBDataTable
                    data={sipMiningData}
                    tableFoot={false}
                    responsive
                  />
                </div>
              </div>
            </div>
         
        ) : (
          <h3 className="text-center mt-3 ">Data Not found</h3>
        )}
         </section>
      </div>
    </main>
  );
}
