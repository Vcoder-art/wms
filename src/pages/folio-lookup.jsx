import React, { useEffect, useState } from "react";
import { FaChartLine } from "react-icons/fa";
import { FolioLookupCtrl, columns } from "../folio-lookup";
import { MDBDataTable } from "mdbreact";
import Select from "react-select";
import DataNotFound from "../components/data-not-found";
import { ExcelDownloader } from "../uploader/excel-downloader";
import DetailsPopup from "../components/details";
import { PortfolioController } from "../portfolio";

const FolioLookup = () => {
  const [folio, setFolio] = useState("");

  const [nameOrPanList, setNameOrPanList] = useState([]);
  const [applicant, setApplicant] = useState("");
  const [nameOrPanValue, setNameOrPanValue] = useState("");

  const [category, setCategory] = useState("");
  const [folioList, setFolioList] = useState({ columns, rows: [] });
  const [amcs, setAmcs] = useState([]);
  const [amcValue, setAmcValue] = useState();
  const [schemes, setSchemes] = useState([]);
  const [schemeValue, setSchemeValue] = useState("");
  const [rta, setRta] = useState("");
  const [popup, setPopup] = useState(false);
  const [folioDetails, setFolioDetails] = useState("");
  const [folioState, setFolioState] = useState("no");

  const onSubmit = () => {
    console.log(nameOrPanValue);
    FolioLookupCtrl.folioLookup(
      {
        folio,
        name: nameOrPanValue?.value?.Name,
        pan: nameOrPanValue?.value?.Pan,
        gpan: nameOrPanValue?.value?.Gpan,
        category,
        schemecode: schemeValue?.value,
        rta,
        folioState,
      },
      (data) => setFolioList({ ...folioList, rows: data }),
      getFullFolioDetails
    );
  };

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
    FolioLookupCtrl.getAmcs(setAmcs);
  }, []);

  const amcChangeHandler = (e) => {
    setAmcValue(e);
    FolioLookupCtrl.getSchemes(e.value, setSchemes);
  };

  const clearAmc = () => {
    setAmcValue("");
    setSchemeValue("");
    setSchemes([]);
  };

  const getFullFolioDetails = (el) => {
    FolioLookupCtrl.getFullFolioDetails(el, setFolioDetails, setPopup);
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
                      Folio Lookup
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row  mt-5 shadow-search">
            <DetailsPopup setShow={setPopup} show={popup} data={folioDetails} />

            <div className="col-12 col-md-4">
              <label htmlFor="applicant">
                <b>Folio</b>
              </label>
              <input
                type="text"
                value={folio}
                onChange={(e) => setFolio(e.target.value)}
                className="form-control"
              />
            </div>

            <div className="col-12 col-md-4">
              <label htmlFor="applicant">
                <b>Applicant</b>
              </label>
              <Select
                onInputChange={(e) => setApplicant(e)}
                inputValue={applicant}
                options={nameOrPanList}
                value={nameOrPanValue}
                onChange={(e) => setNameOrPanValue(e)}
              />
            </div>

            <div className="col-12 col-md-4">
              {amcValue ? (
                <div>
                  <label htmlFor="applicant">
                    <div className="d-flex wmsw_fit_content mb-2">
                      <span className="text-white px-1 rounded_setwms_tbn">
                        {amcValue.label}
                      </span>
                      <span
                        className="text-white px-1 xx_btn_wmsradio"
                        onClick={clearAmc}
                      >
                        X
                      </span>
                    </div>
                  </label>
                  <span> / Schemes</span>
                  <Select
                    // isDisabled={!Boolean(rm)}
                    // onInputChange={(e) => setApplicant(e)}
                    // inputValue={applicant}
                    options={schemes}
                    value={schemeValue}
                    onChange={(e) => setSchemeValue(e)}
                  />
                </div>
              ) : (
                <>
                  <label htmlFor="applicant">
                    <b>Amc</b>
                  </label>

                  <Select
                    // isDisabled={!Boolean(rm)}
                    // onInputChange={(e) => setApplicant(e)}
                    // inputValue={applicant}
                    options={amcs}
                    value={amcValue}
                    onChange={amcChangeHandler}
                  />
                </>
              )}
            </div>

            <div class="form-check mt-2">
              <div
                class="form-check form-switch"
                style={{ display: "flex", gap: 10, paddingLeft: 0 }}
              >
                <span class="form-check-label">Show all folios</span>
                <span>
                  <input
                    style={{ float: "none", marginLeft: 0 }}
                    class="form-check-input"
                    type="checkbox"
                    id="folioSwitch"
                    onChange={(e) =>
                      setFolioState(e.target.checked ? "yes" : "no")
                    }
                  />
                </span>
                <span class="form-check-label">Show active folios</span>
              </div>
            </div>

            {/* <div className="col-12 col-md-4">
              <label htmlFor="applicant">
                <b>Category</b>
              </label>
              <select
                className="form-control"
                onChange={(e) => setCategory(e.target.value)}
                disabled={true}
              >
                <option value="all">All</option>
                <option value="equity">Equity</option>
                <option value="debt">Debt</option>
              </select>
            </div> */}
            {/* 
            <div className="col-12 col-md-4">
              <label htmlFor="applicant">
                <b>RTA</b>
              </label>
              <select
                className="form-control"
                onChange={(e) => setRta(e.target.value)}
              >
                <option value="cams">CAMS</option>
                <option value="karvy">KARVY</option>
              </select>
            </div> */}

            <div className="col-12 col-md-2 align-self-center mt-4">
              <button
                className="bg-gradient-primary  text-white p-2 custom-button padding-btn "
                onClick={onSubmit}
              >
                Submit
              </button>
            </div>
          </div>

          <button
            className="btn btn-success"
            disabled={folioList.rows.length < 1}
            onClick={() =>
              ExcelDownloader.ExportToExcel(folioList.rows, "folio-lookup")
            }
          >
            export xlsx
          </button>

          {folioList.rows.length > 0 ? (
            <div className="mt-4">
              <MDBDataTable
                data={folioList}
                tableFoot={false}
                entries={100}
                // responsive
                // maxHeight={600}
                // scrollY={true}
                // scrollX={false}
                // entries={50}
              />
            </div>
          ) : (
            <DataNotFound />
          )}
        </div>
      </main>
    </>
  );
};
export default FolioLookup;
