import React, { useEffect, useState } from "react";
import { FaChartLine } from "react-icons/fa";
import { RMappingCtrl, clientColumns } from "../rm-mapping";
import { MDBDataTable } from "mdbreact";
import { ExcelDownloader } from "../uploader/excel-downloader";
import Select from "react-select";

const RmMapping = () => {
  const [rmList, setRmList] = useState([]);
  const [rm, setRm] = useState("");
  const [rmClients, setRmClients] = useState({
    columns: clientColumns,
    rows: [],
  });
  const [clientDetails, setClientDetails] = useState("");
  const [unmappedRMList, setUnmappedRMList] = useState([]);

  //dropdown related state
  const [nameOrPanList, setNameOrPanList] = useState([]);
  const [applicant, setApplicant] = useState("");
  const [nameOrPanValue, setNameOrPanValue] = useState("");

  useEffect(() => {
    RMappingCtrl.getRmUsers(setRmList);
    RMappingCtrl.getUnmappedRmList(setUnmappedRMList);
  }, []);

  function test(data) {
    setNameOrPanList(data);
  }

  useEffect(() => {
    if (applicant) {
      const time = setTimeout(() => {
        //api call and set setNameOrPanList
        RMappingCtrl.searchNameOrPan(applicant, test);
      }, 500);
      return () => clearTimeout(time);
    }
  }, [applicant]);

  const onMap = () => {
    RMappingCtrl.RmMapping(
      {
        rm: rm.label,
        rmid: rm.value,
        clientname: nameOrPanValue.value.Name,
        pan: nameOrPanValue.value.Pan,
        gpan: nameOrPanValue.value.Gpan,
        userid: nameOrPanValue.value.userid,
      },
      (clients) => {
        setRmClients({ ...rmClients, rows: clients });
      },
      setClientDetails
    );
  };

  const rmChangeHandler = (e) => {
    clearClientDetails();
    setRm(e);
    RMappingCtrl.rmClientList(e.label, (clients) => {
      setRmClients({ ...rmClients, rows: clients });
    });
  };

  const clientChangeHandler = (e) => {
    setNameOrPanValue(e);
    RMappingCtrl.clientDetails(e.value, setClientDetails);
  };

  const clearClientDetails = () => {
    setNameOrPanList([]);
    setNameOrPanValue("");
    setClientDetails("");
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
                      RM Mapping
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button
            className="btn btn-success"
            disabled={unmappedRMList.length < 1}
            onClick={() =>
              ExcelDownloader.ExportToExcel(
                unmappedRMList,
                "Unmapped-client-list"
              )
            }
          >
            Unmapped Clients
          </button>

          <div className="row  mt-5 shadow-search">
            <div className="col-12 col-md-4">
              <label htmlFor="applicant">
                <b>RM's</b>
              </label>
              <Select options={rmList} value={rm} onChange={rmChangeHandler} />
            </div>

            <div className="col-12 col-md-4">
              <label htmlFor="applicant">
                <b>Client Search</b>
              </label>
              <Select
                // isDisabled={!Boolean(rm)}
                onInputChange={(e) => setApplicant(e)}
                inputValue={applicant}
                options={nameOrPanList}
                value={nameOrPanValue}
                onChange={clientChangeHandler}
              />
            </div>

            <div className="col-12 col-md-2 align-self-center mt-4">
              <button
                onClick={onMap}
                className="bg-gradient-primary text-white p-2 custom-button padding-btn "
                // disabled={!nameOrPanValue || !rm}
                disabled={true}
              >
                Map
              </button>
            </div>
          </div>
          {clientDetails && (
            <>
              <div className="row mt-5 table-shadow bg-white p-2">
                <h4>Client Details</h4>
                <section className="upload-recm ">
                  <table className="table" id="printedData">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>RM</th>
                        <th>Name</th>
                        <th>Pan</th>
                        <th>RMID</th>
                        <th>GPAN</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>{clientDetails.ENTRY_DATE}</td>
                        <td>{clientDetails.RM}</td>
                        <td>{clientDetails.CLIENTNAME}</td>
                        <td>{clientDetails.PAN ? clientDetails.PAN : "---"}</td>
                        <td>{clientDetails.RMID}</td>
                        <td>
                          {clientDetails.GPAN ? clientDetails.GPAN : "---"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </section>
              </div>
            </>
          )}

          {rmClients.rows.length > 0 && (
            <button
              className="btn btn-success mt-5"
              onClick={() =>
                ExcelDownloader.ExportToExcel(
                  rmClients.rows,
                  rm.label.toLowerCase()
                )
              }
            >
              Export
            </button>
          )}

          {/* {rmClients.length > 0 && (
            <div className="row table-shadow bg-white p-2">
              <section className="upload-recm ">
                <table className="table" id="printedData">
                  <thead>
                    <tr>
                      <th>Sr.No</th>
                      <th>Name</th>
                      <th>Pan</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rmClients.map((el, i) => (
                      <tr key={i}>
                        <td>{i + 1}</td>
                        <td>{el.CLIENTNAME}</td>
                        <td>{el.PAN}</td>
                        <td>{el.ENTRY_DATE}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            </div>
          )} */}
          <div className="row mt-5 clientmap">
            <div className="col-12 bg-white p-3 table-shadow mb-5">
              <MDBDataTable
                maxHeight={500}
                entries={100}
                data={rmClients}
                tableFoot={false}
                scrollY={true}
              />
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
export default RmMapping;
