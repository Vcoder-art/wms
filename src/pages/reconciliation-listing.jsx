import { React, useEffect, useState } from "react";
import { BiDetail } from "react-icons/bi";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { MDBDataTable } from "mdbreact";
import {
  ReconciliationListing,
  reconciliationColumns,
} from "../aum-upload-folios";
import { ExcelDownloader } from "../uploader/excel-downloader";
import NotFound from "../components/not-found";

const data = {
  columns: reconciliationColumns,
  rows: [],
};

const Reconciliation_Listing = () => {
  const [missingList, setMissingList] = useState(data);
  const [unmatchedList, setUnmatchedList] = useState(data);
  const [tabName, setTabName] = useState("unmatched");

  useEffect(() => {
    ReconciliationListing.getReconciliationListing(setListing);
  }, []);

  const setListing = ({ missing, unmatched }) => {
    setMissingList({ ...missingList, rows: missing });
    setUnmatchedList({ ...unmatchedList, rows: unmatched });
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
                          <BiDetail size="23" />
                        </span>
                      </span>
                      Reconciliation Listing
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row justify-content-center mt-2  reconciliation">
            <div className="col-12 ">
              {tabName == "unmatched" ? (
                <button
                  className="btn btn-success"
                  disabled={unmatchedList.rows.length == 0}
                  onClick={() =>
                    ExcelDownloader.ExportToExcel(
                      unmatchedList.rows,
                      "unmatched"
                    )
                  }
                >
                  Export
                </button>
              ) : (
                <button
                  className="btn btn-success"
                  disabled={missingList.rows.length == 0}
                  onClick={() =>
                    ExcelDownloader.ExportToExcel(missingList.rows, "missing")
                  }
                >
                  Export
                </button>
              )}

              <div className="row justify-content-center">
                <Tabs className="mt-2 sipstpswp transaction">
                  <div className="row justify-content-center ">
                    <div className="col-12 col-md-6">
                      <TabList>
                        <Tab onClick={() => setTabName("unmatched")}>
                          Unmatched
                        </Tab>
                        <Tab onClick={() => setTabName("missing")}>Missing</Tab>
                        {/* <Tab>Matched</Tab> */}
                      </TabList>
                    </div>

                    <div className="my-5">
                      <TabPanel className="">
                        {unmatchedList.rows.length > 0 ? (
                          <div className="row">
                            <div className="col-md-12 bg-white p-lg-5 p-2 table-shadow mb-5">
                              <MDBDataTable
                                data={unmatchedList}
                                tableFoot={false}
                                responsive
                              />
                            </div>
                          </div>
                        ) : (
                          <NotFound />
                        )}
                      </TabPanel>
                      <TabPanel>
                        {missingList.rows.length > 0 ? (
                          <div className="row">
                            <div className="col-md-12 bg-white p-lg-5 p-2 table-shadow mb-5">
                              <MDBDataTable
                                data={missingList}
                                tableFoot={false}
                                responsive
                              />
                            </div>
                          </div>
                        ) : (
                          <NotFound />
                        )}
                      </TabPanel>
                      {/* <TabPanel>
                        <div className="row">
                          <div className="col-md-12 bg-white p-lg-5 p-2 table-shadow mb-5">
                            <MDBDataTable
                              data={data}
                              tableFoot={false}
                              responsive
                            />
                          </div>
                        </div>
                      </TabPanel> */}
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
export default Reconciliation_Listing;
