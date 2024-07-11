import React, { useEffect, useState } from "react";
import { TbReportAnalytics } from "react-icons/tb";
import Select from "react-select";
import { MDBDataTable } from "mdbreact";
import { RM_Wise_Report, data } from "../rm-wise-report";
import { currentDate, yesterday } from "../transaction";

export default function RMwisereport() {
  const [rmList, setRMList] = useState([]);
  const [fromDate, setFromDate] = useState(yesterday);
  const [toDate, setToDate] = useState(currentDate);
  const [apiType, setApiType] = useState("");
  const [transactionData, setTransactionData] = useState(data);
  //dropdown list
  const [rmDetails, setRMDetails] = useState("");

  useEffect(() => {
    RM_Wise_Report.getRmUsers(setRMList);
  }, []);

  const onSubmit = () => {
    RM_Wise_Report.onSubmit(
      {
        fromDate,
        toDate,
        apiType,
        rmid: rmDetails.value,
      },
      dataSetter
    );
  };

  const dataSetter = (data) => {
    setTransactionData({ ...transactionData, rows: data });
  };

  const changeHandler = (e) => {
    setApiType(e.target.value);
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
                    RM Wise Report
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section>
          <div className="container-fluid ">
            <div className="row  mt-2 shadow-search">
              <div className="col-12 col-md-4">
                <label htmlFor="applicant">
                  <b>RM's</b>
                </label>
                <Select
                  options={rmList}
                  value={rmDetails}
                  onChange={(e) => setRMDetails(e)}
                />
              </div>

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
              <div className="col-8 d-flex mt-4 pt-1 justify-content-around">
                <label htmlFor="applicant">
                  <b>Reports :</b>
                </label>
                <br />
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    value={"SIP"}
                    onChange={changeHandler}
                    name="flexRadioDefault"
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
                    name="flexRadioDefault"
                    id="STP"
                    value="STP"
                    onChange={changeHandler}
                  />
                  <label class="form-check-label" for="STP">
                    STP
                  </label>
                </div>
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    name="flexRadioDefault"
                    id="SWP"
                    value="SWP"
                    onChange={changeHandler}
                  />
                  <label class="form-check-label" for="SWP">
                    SWP
                  </label>
                </div>
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    name="flexRadioDefault"
                    id="transaction"
                    value="transaction"
                    onChange={changeHandler}
                  />
                  <label class="form-check-label" for="transaction">
                    Transaction
                  </label>
                </div>
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    name="flexRadioDefault"
                    value="tax-saving"
                    onChange={changeHandler}
                    id="taxsaving"
                  />
                  <label class="form-check-label" for="taxsaving">
                    Tax Saving
                  </label>
                </div>
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    name="flexRadioDefault"
                    id="dividend"
                    value="dividend"
                    onChange={changeHandler}
                  />
                  <label class="form-check-label" for="dividend">
                    Dividend
                  </label>
                </div>
              </div>
              <div className="col-12 col-md-4 align-self-center mt-4 text-center">
                <button
                  onClick={onSubmit}
                  disabled={!rmDetails || !apiType}
                  // className="bg-gradient-primary text-white p-2 custom-button padding-btn "
                  className="btn btn-primary"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="upload-recm my-5">
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-12 bg-white p-lg-5 p-4 table-shadow mb-5">
                <MDBDataTable
                  data={transactionData}
                  tableFoot={false}
                  responsive
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
