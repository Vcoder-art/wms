import { React, useState, useEffect } from "react";
import { FaDatabase } from "react-icons/fa";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { MDBDataTable } from "mdbreact";
import { PortfolioController } from "../portfolio";
import Select from "react-select";
import { columns, DataManagement } from "../data-management";
import DetailsPopup from "../components/details";
import {ExcelDownloader} from "../uploader/excel-downloader"

const data = {
  columns,
  rows: [],
};

const Data_Management = () => {
  const [applicant, setApplicant] = useState("");
  const [nameOrPanList, setNameOrPanList] = useState([]);
  const [nameOrPanValue, setNameOrPanValue] = useState("");
  const [clientDetails, setClientDetails] = useState(data);
  const [fullFolioDetails, setFullFolioDetails] = useState("");
  const [shortFolioDetails, setShortFolioDetails] = useState(data);
  const [popup, setPopup] = useState(false);
  const [folio, setFolio] = useState("");

  useEffect(() => {
    if (applicant) {
      const time = setTimeout(() => {
        //api call and set setNameOrPanList
        PortfolioController.searchNameOrPan(applicant, setNameOrPanList);
      }, 500);
      return () => clearTimeout(time);
    }
  }, [applicant]);

  const getClientDetails = (e) => {
    setNameOrPanValue(e);
    DataManagement.getClientDetails(
      e.value,
      (data) => setClientDetails({ ...clientDetails, rows: data }),
      getFullFolioDetails
    );
  };

  const getFullFolioDetails = (el) => {
    DataManagement.getFullFolioDetails(el, setFullFolioDetails, setPopup);
  };

  const getShortFolioDetail = () => {
    DataManagement.getShortFolioDetail(
      folio,
      (data) => setShortFolioDetails({ ...shortFolioDetails, rows: data }),
      getFullFolioDetails
    );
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
                          <FaDatabase size="23" />
                        </span>
                      </span>
                      Data Management
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row justify-content-center mt-5">
            <DetailsPopup
              setShow={setPopup}
              show={popup}
              data={fullFolioDetails}
            />
            <div className="col-12 ">
              <div className="row justify-content-center">
                <Tabs className="mt-5 sipstpswp transaction">
                  <div className="row justify-content-center ">
                    <div className="col-12 col-md-6">
                      <TabList>
                        <Tab>Search Name / Pan</Tab>
                        <Tab>Search Folio</Tab>
                      </TabList>
                    </div>
                    <div className="my-5">
                      <TabPanel>
                        <div className="row justify-content-center">
                          <div className="col-6">
                            <Select
                              onInputChange={(e) => setApplicant(e)}
                              inputValue={applicant}
                              options={nameOrPanList}
                              value={nameOrPanValue}
                              onChange={getClientDetails}
                            />
                          </div>
                        </div>

                        <br />

                        <div className="col-12">
                          <button className="btn btn-primary" disabled={clientDetails.rows.length < 1} onClick={()=>ExcelDownloader.ExportToExcel(clientDetails.rows,"ClientDetails")}>Export Excel</button>
                          <section className="upload-recm ">
                            <div className="container-fluid">
                              <div className="row">
                                <div className="col-md-12 bg-white p-lg-5 p-2 table-shadow mb-5">
                                  <MDBDataTable
                                    data={clientDetails}
                                    pagination
                                  />
                                </div>
                              </div>
                            </div>
                          </section>
                        </div>
                      </TabPanel>

                      <TabPanel>
                        <div className="row justify-content-center">
                          <div className="col-sm-4">
                            <input
                              type="text"
                              className="form-control"
                              value={folio}
                              onChange={(e) => setFolio(e.target.value)}
                            />
                          </div>

                          <div className="col-sm-2">
                            <button
                              className="bg-gradient-primary text-white p-2 custom-button padding-btn "
                              onClick={getShortFolioDetail}
                            >
                              Show
                            </button>
                          </div>
                        </div>

                        <br />

                        <div className="row">

                          <div className="col-12">
                            <button className="btn btn-primary" disabled={shortFolioDetails.rows.length < 1} onClick={()=>ExcelDownloader.ExportToExcel(shortFolioDetails.rows,"ShortFolios")}>Export Excel</button>
                            <section className="upload-recm ">
                              <div className="container-fluid">
                                <div className="row">
                                  <div className="col-md-12 bg-white p-lg-5 p-2 table-shadow mb-5">
                                    <MDBDataTable
                                      data={shortFolioDetails}
                                      pagination
                                    />
                                  </div>
                                </div>
                              </div>
                            </section>
                          </div>
                        </div>
                      </TabPanel>
                    </div>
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
export default Data_Management;
