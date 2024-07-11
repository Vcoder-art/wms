import { React, useEffect, useState } from "react";
import { MdSavings } from "react-icons/md";
import Select from "react-select";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { MDBDataTable } from "mdbreact";
import { data, TaxSavingController } from "../tax-saving";
import { yearsList } from "../dividend";
import { PortfolioController } from "../portfolio";
import { ExcelDownloader } from "../uploader/excel-downloader";

const Tax_Saving_Investment = () => {
  const [year, setYear] = useState(yearsList[0]);
  const [clientList, setClientList] = useState(data);
  const [clientTotalData, setClientTotalData] = useState("");
  const [familyData, setFamilyData] = useState(data);
  const [tabName, setTabName] = useState("all_data");

  //dropdown related states
  const [nameOrPanList, setNameOrPanList] = useState([]);
  const [applicant, setApplicant] = useState("");
  const [nameOrPanValue, setNameOrPanValue] = useState("");
  const [familyDropdownList, setFamilyDropdownList] = useState([]);
  const [familyDropdownValue, setFamilyDropdownValue] = useState("");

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
      TaxSavingController.getAllData(year.value, clientListHandler);
    else {
      setNameOrPanList([]);
      setNameOrPanValue("");
      setFamilyDropdownList([]);
      setFamilyDropdownValue("");
      setFamilyData(data);
    }
  }, [year, tabName]);

  const clientListHandler = (list) => {
    setClientList({ ...clientList, rows: list });
  };

  const setClientWiseList = (e) => {
    setNameOrPanValue(e);
    setFamilyDropdownList([]);
    setFamilyDropdownValue("");
    setFamilyData(data);
    TaxSavingController.getClientWiseData(
      year.value,
      e.value,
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
    setFamilyDropdownList(valueAndLabelArray);
  };

  const familyDataHandler = (e) => {
    setFamilyDropdownValue(e);
    setFamilyData({ ...familyData, rows: clientTotalData[e.value] });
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
                          <MdSavings size="23" />
                        </span>
                      </span>
                      Tax Saving Investment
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
                  <label className="mb-2">
                    <b>Select Financial Year</b>
                  </label>
                  <Select
                    options={yearsList}
                    value={year}
                    onChange={(e) => setYear(e)}
                  />
                </div>
                <Tabs className="mt-5 taxsaving">
                  <div className="row justify-content-center ">
                    <div className="col-12 col-md-4">
                      <TabList>
                        <Tab onClick={() => setTabName("all_data")}>
                          All Data
                        </Tab>
                        <Tab onClick={() => setTabName("client_wise")}>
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
                              <MDBDataTable
                                data={clientList}
                                tableFoot={false}
                                responsive
                              />
                              {/* <div className="row p-3 bg-hero shadowc">
                                <div className="col-6 col-md-6">
                                  <h5 className="mb-0 text-purple">
                                    <b>Grand Total</b>
                                  </h5>
                                </div>
                                <div className="col-6 col-md-6 text-end">
                                  <h6 className="mb-0 text-purple">
                                    <b>5465456</b>
                                  </h6>
                                </div>
                              </div> */}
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
                                {familyDropdownList.length > 0 && (
                                  <div className="col-12 col-md-4">
                                    <h6 className="mb-3 text-black">
                                      Select Member
                                    </h6>

                                    <Select
                                      options={familyDropdownList}
                                      value={familyDropdownValue}
                                      onChange={familyDataHandler}
                                    />
                                  </div>
                                )}
                              </div>
                              <MDBDataTable
                                data={familyData}
                                tableFoot={false}
                                responsive
                              />
                              {/* <div className="row p-3 bg-hero shadowc">
                                <div className="col-6 col-md-6">
                                  <h5 className="mb-0 text-purple">
                                    <b>Grand Total</b>
                                  </h5>
                                </div>
                                <div className="col-6 col-md-6 text-end">
                                  <h6 className="mb-0 text-purple">
                                    <b>5465456</b>
                                  </h6>
                                </div>
                              </div> */}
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
export default Tax_Saving_Investment;
