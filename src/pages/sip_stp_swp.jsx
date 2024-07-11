import { React, useEffect, useState } from "react";
import { MdSip } from "react-icons/md";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { MDBDataTable } from "mdbreact";
import { data } from "../sip-stp/columns";
import { yesterday, currentDate } from "../transaction";
import { SipStpController,themes } from "../sip-stp";
import { PortfolioController } from "../portfolio";
import Select from "react-select";
import { ExcelDownloader } from "../uploader/excel-downloader"



const Sip_Stp_Swp = () => {
  const [fromDate, setFromDate] = useState(yesterday);
  const [toDate, setToDate] = useState(currentDate);

  const [transType, setTransType] = useState("SIP");
  const [clientTransType, setClientTransType] = useState("SIP");
  const [clientList, setClientList] = useState(data);
  const [familyData, setFamilyData] = useState(data);
  const [tabName, setTabName] = useState("all_data");
  const [totalAmount, setTotalAmount] = useState(0);
  const [allTotal, setAllTotal] = useState(0);
  const [theme,setTheme] = useState(themes[0])

  //dropdown related states
  const [nameOrPanList, setNameOrPanList] = useState([]);
  const [nameOrPanValue, setNameOrPanValue] = useState("");
  const [familyDropdownList, setFamilyDropdownList] = useState([]);
  const [familyDropdownValue, setFamilyDropdownValue] = useState("");
  const [clientTotalData, setClientTotalData] = useState("");
  const [applicant, setApplicant] = useState("");
  const [paging, setPaging] = useState(true)
  

  useEffect(() => {
    if (applicant) {
      const time = setTimeout(() => {
        //api call and set setNameOrPanList
        PortfolioController.searchNameOrPan(applicant, setNameOrPanList);
      }, 500);
      return () => clearTimeout(time);
    }
  }, [applicant]);

  useEffect(() => {
    if (tabName == "all_data")
      SipStpController.getAllData(
        { fromDate, toDate, transType },
        clientListHandler
      );
    else if (nameOrPanValue) {
      setClientWiseList(nameOrPanValue);
    }
  }, [fromDate, toDate, transType, clientTransType, tabName]);

  const clientListHandler = (list,total) => {
    setAllTotal(total);
    setClientList({ ...clientList, rows: list });
  };

  const setClientWiseList = (e) => {
    setNameOrPanValue(e);
    setFamilyDropdownList([]);
    setFamilyData(data);
    setTotalAmount(0)
    SipStpController.getClientWiseData(
      {
        fromDate,
        toDate,
        clientTransType,
        client: e.value,
      },
      familyDropdownHandler
    );
  };

  const familyDropdownHandler = (data) => {
    setClientTotalData(data);
    const arrayOfKeys = Object.keys(data);
    const valueAndLabelArray = arrayOfKeys.map((el) => {
      return { value: el, label: el };
    });
    setFamilyDropdownValue(valueAndLabelArray[0]);
    setFamilyData({ ...familyData, rows: data[valueAndLabelArray[0].value] });
    totalCount(data[valueAndLabelArray[0].value]);
    setFamilyDropdownList(valueAndLabelArray);
  };

  const familyDataHandler = (e) => {
    setFamilyDropdownValue(e);
    totalCount(clientTotalData[e.value]);
    setFamilyData({ ...familyData, rows: clientTotalData[e.value] });
  };

  // const clearClientWiseData = () => {
  // setNameOrPanList([]);
  // setNameOrPanValue("");
  // setFamilyDropdownList([]);
  // setFamilyDropdownValue("")
  //   setFamilyData(data);
  // };

  const clientTransTypeHandler = (e) => {
    setClientTransType(e.target.value);
  };

  const totalCount = (clientData) => {
    let total = 0;
    clientData.forEach((el) => {
      total += el.AMOUNT;
    });
    setTotalAmount(total);
  };

  const themeToggling = () => {
   theme == themes[0] ? setTheme(themes[1]) : setTheme(themes[0]);
  }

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
                          <MdSip size="23" />
                        </span>
                      </span>
                      SIP / STP / SWP
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row justify-content-center mt-5">
            <div className="col-12 ">
              <div className="row justify-content-center">
                <div className="col-12 col-md-4">
                  <p>From</p>
                  <input
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    type="date"
                    className="form-control"
                    onKeyDown={(e) => e.preventDefault()}
                    name=""
                    id=""
                  />
                </div>

                <div className="col-12 col-md-4">
                  <p>To</p>
                  <input
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    type="date"
                    className="form-control"
                    onKeyDown={(e) => e.preventDefault()}
                    name=""
                    id=""
                  />
                </div>
                <Tabs className="mt-5 sipstpswp">
                  <div className="row justify-content-center ">
                    <div className="col-12 col-md-4">
                      <TabList>
                        <Tab onClick={() => setTabName("all_data")}>
                          All Data
                        </Tab>
                        <Tab onClick={() => setTabName("client_client")}>
                          Client Wise
                        </Tab>
                      </TabList>
                    </div>
                  </div>
                  {tabName == "all_data" ? (
                    <button
                      className="btn btn-success"
                      disabled={clientList.rows.length < 1}
                      onClick={() =>
                        ExcelDownloader.ExportToExcel(clientList.rows)
                      }
                    >
                      export xlsx
                    </button>
                  ) : (
                    <button
                      className="btn btn-success"
                      disabled={familyData.rows.length < 1}
                      onClick={() =>
                        ExcelDownloader.ExportToExcel(
                          familyData.rows,
                          familyData.rows[0].INVNAME
                        )
                      }
                    >
                      export xlsx
                    </button>
                  )}
                  <div className="my-5">
                    <TabPanel className="">
                      <section className="upload-recm ">
                        <div className="container-fluid">
                          <div className="row">
                            <div className="col-md-12 bg-white p-lg-5 p-2 table-shadow mb-5">
                              <div className="shadowc p-3 mb-5 bg-hero">
                                <h6 className="mb-3 text-black">
                                  Transaction Type :
                                </h6>
                                <input
                                  type="radio"
                                  id="sip"
                                  name="transact"
                                  checked={transType == "SIP"}
                                  onChange={(e) => setTransType(e.target.value)}
                                  value="SIP"
                                  className="form-check-input"
                                />
                                <label for="sip" className="ps-2">
                                  SIP
                                </label>
                                <input
                                  type="radio"
                                  id="stp"
                                  name="transact"
                                  checked={transType == "STP In"}
                                  onChange={(e) => setTransType(e.target.value)}
                                  value="STP In"
                                  className="ms-3 form-check-input"
                                />
                                <label for="stp" className="ps-2">
                                  STP
                                </label>
                                <input
                                  type="radio"
                                  id="swp"
                                  name="transact"
                                  checked={transType == "SWP"}
                                  value="SWP"
                                  onChange={(e) => setTransType(e.target.value)}
                                  className="ms-3 form-check-input"
                                />
                                <label for="swp" className="ps-2">
                                  SWP
                                </label>
                              </div>
                              <button
                                className="btn btn-secondary"
                                onClick={() => {
                                  setPaging(!paging);
                                  setClientList({ ...clientList });
                                }}
                              >
                                {paging ? "Off" : "On"} paging
                              </button>

                              <button
                                className="btn btn-secondary"
                                onClick={themeToggling}
                              >
                                toggle theme
                              </button>

                              <MDBDataTable
                                data={clientList}
                                tableFoot={false}
                                responsive
                                sortable={true}
                                paging={paging}
                                tbodyColor={theme.tbodyColor}
                                theadColor={theme.theadColor}
                                theadTextWhite={theme.textColor}
                                tbodyTextWhite={theme.textColor}
                              />

                              <div className="table-responsive portfolio3">
                                <table className="table">
                                  <tbody>
                                    <tr className="bg-total">
                                      <th className="ps-3">Total Value</th>
                                      <th></th>
                                      <th></th>
                                      <th></th>
                                      <th>{allTotal.toFixed(3)}</th>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          </div>
                        </div>
                      </section>
                    </TabPanel>
                    <TabPanel>
                      <section className="upload-recm ">
                        <div className="container-fluid">
                          <div className="row">
                            <div className="col-md-12 bg-white p-lg-5 p-4 table-shadow mb-5">
                              <div className="row shadowc p-3 mb-5 bg-hero">
                                <div className="col-12 col-md-4">
                                  <h6 className="mb-3 text-black">Applicant</h6>
                                  <Select
                                    onInputChange={(e) => setApplicant(e)}
                                    inputValue={applicant}
                                    options={nameOrPanList}
                                    value={nameOrPanValue}
                                    onChange={setClientWiseList}
                                  />
                                </div>

                                <div className="col-12 col-md-4">
                                  {familyDropdownList.length > 0 && (
                                    <>
                                      <h6 className="mb-3 text-black">
                                        Select Member
                                      </h6>

                                      <Select
                                        options={familyDropdownList}
                                        value={familyDropdownValue}
                                        onChange={familyDataHandler}
                                      />
                                    </>
                                  )}
                                </div>

                                <div className="col-12 col-md-4 text-lg-center mt-3 mt-lg-0 ">
                                  <h6 className="mb-3 text-black ">
                                    Transaction Type
                                  </h6>
                                  <input
                                    type="radio"
                                    id="sip"
                                    name="transact"
                                    checked={clientTransType == "SIP"}
                                    onChange={clientTransTypeHandler}
                                    value="SIP"
                                    className="form-check-input"
                                  />
                                  <label for="sip" className="ps-2">
                                    SIP
                                  </label>
                                  <input
                                    type="radio"
                                    id="stp"
                                    name="transact"
                                    checked={clientTransType == "STP In"}
                                    onChange={clientTransTypeHandler}
                                    value="STP In"
                                    className="ms-3 form-check-input"
                                  />
                                  <label for="stp" className="ps-2">
                                    STP
                                  </label>
                                  <input
                                    type="radio"
                                    id="swp"
                                    name="transact"
                                    checked={clientTransType == "SWP"}
                                    onChange={clientTransTypeHandler}
                                    value="SWP"
                                    className="ms-3 form-check-input"
                                  />
                                  <label for="swp" className="ps-2">
                                    SWP
                                  </label>
                                </div>
                              </div>
                              <MDBDataTable
                                data={familyData}
                                tableFoot={false}
                                responsive
                                sortable
                              />

                              <div className="table-responsive portfolio3">
                                <table className="table">
                                  <tbody>
                                    <tr className="bg-total">
                                      <th className="ps-3">Total Value</th>
                                      <th></th>
                                      <th></th>
                                      <th></th>
                                      <th>{totalAmount.toFixed(3)}</th>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          </div>
                        </div>
                      </section>
                    </TabPanel>
                  </div>
                </Tabs>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
export default Sip_Stp_Swp;
