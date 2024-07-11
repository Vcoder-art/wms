import React, { useState, useEffect } from "react";
import { BiDetail } from "react-icons/bi";
import Select from "react-select";
import { PortfolioController } from "../portfolio";
import { FolioDetailsController } from "../folio-details";

const initState = {
  folio: {},
  transaction: [],
};

const Folio_Details = () => {
  const [nameOrPanList, setNameOrPanList] = useState([]);
  const [applicant, setApplicant] = useState("");
  const [nameOrPanValue, setNameOrPanValue] = useState("");
  const [foliosList, setFoliosList] = useState([]);
  const [folioValue, setFolioValue] = useState("");
  const [folioDetails, setFolioDetails] = useState(initState);

  useEffect(() => {
    if (applicant) {
      const time = setTimeout(() => {
        //api call and set setNameOrPanList
        PortfolioController.searchNameOrPan(applicant, setNameOrPanList);
      }, 500);
      return () => clearTimeout(time);
    }
  }, [applicant]);

  const getFolios = (e) => {
    setNameOrPanValue(e);

    //clear folio dropdown and its value
    setFolioValue("");

    //clear folio details
    setFolioDetails(initState);

    FolioDetailsController.getFolios(e.value, setFoliosList);
  };

  const getFolioDetails = (e) => {
    setFolioValue(e);
    FolioDetailsController.getSchemes(e, setFolioDetails);
  };



  return (
    <>
      <main id="main">
        <div className="content-wrapper">
          <div className="container-fluid">
            <div className="page-nav">
              <div className="row">
                <div className="col-lg-12">
                  <div className="page-header ms-2">
                    <h3 className="page-title">
                      <span className="page-title-icon bg-gradient-primary text-white me-2">
                        <span>
                          <BiDetail size="20" />
                        </span>
                      </span>
                      Folio Details
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            <div className="view-folio">
              <h3 className="mt-5 text-center">View Folio</h3>
              <div className="row  mt-4 shadow-search">
                <div className="col-12 col-md-4 ">
                  <label htmlFor="applicant">
                    <b>Applicant</b>
                  </label>
                  <Select
                    onInputChange={(e) => setApplicant(e)}
                    inputValue={applicant}
                    options={nameOrPanList}
                    value={nameOrPanValue}
                    onChange={getFolios}
                  />
                </div>
                <div className="col-12 col-md-4 mt-lg-0 mt-3">
                  <label htmlFor="applicant">
                    <b>Folio</b>
                  </label>
                  <Select
                    options={foliosList}
                    value={folioValue}
                    onChange={getFolioDetails}
                    isDisabled={foliosList.length == 0}
                  />
                </div>
                <div className="col-12 col-md-4 mt-lg-0 mt-3">
                  <button
                    className="btn btn-primary"
                    disabled={!nameOrPanValue}
                    onClick={() =>
                      FolioDetailsController.downloadFolioDetails(
                        nameOrPanValue.value
                      )
                    }
                  >
                    Export Excel
                  </button>
                </div>
              </div>
            </div>

            <div className="folio-details foliod mb-5">
              <h3 className="mt-5 text-center">Folio Details</h3>
              <div className="row  mt-4 shadow-search">
                <div className="col-12 table-responsive">
                  <h5 className="bb-dot pb-3">
                    {nameOrPanValue && nameOrPanValue.value.Name}
                  </h5>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bank</th>
                        <th>Account No.</th>
                        <th>Joint 1</th>
                        <th>Joint 2</th>
                        <th>Nominee</th>
                        <th>Nominee-2</th>
                        <th>Nominee-3</th>
                        <th>MOH</th>
                        <th>Status</th>
                        <th>IFSC</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>{folioDetails.folio.BANK}</td>
                        <td>{folioDetails.folio.ACCOUNT}</td>
                        <td>{folioDetails.folio.JTNAME1}</td>
                        <td>{folioDetails.folio.JTNAME2}</td>
                        <td>{folioDetails.folio.NOMINEE1}</td>
                        <td>{folioDetails.folio.NOMINEE2}</td>
                        <td>{folioDetails.folio.NOMINEE3}</td>
                        <td>{folioDetails.folio.MODEOFHOLD}</td>
                        <td>{folioDetails.folio.STATUS}</td>
                        <td>{folioDetails.folio.IFSC}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className="folio-details foliod mb-5">
              {folioDetails.transaction.length > 0 && (
                <h3 className="mt-5 text-center"> Details</h3>
              )}

              {folioDetails.transaction.map((el) => {
                return (
                  <div className="row  mt-4 shadow-search">
                    <div className="col-12 table-responsive">
                      <h5 className="bb-dot pb-3">{el.SCHEME}</h5>
                      <div className="text-center">
                        <div className="row py-2">
                          <div className="col-4">
                            <b>UNIT</b>
                          </div>
                          <div className="col-4">
                            <b>CURRENT VALUE</b>
                          </div>
                          <div className="col-4">
                            <b>PURCHASE VALUE</b>
                          </div>
                        </div>
                        <div className="row border-top py-2">
                          <div className="col-4">{el.UNIT}</div>
                          <div className="col-4">{el.CURRENTVALUE}</div>
                          <div className="col-4">{el.PURCHASE}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Folio_Details;
