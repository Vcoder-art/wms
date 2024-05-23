import React, { useEffect, useState } from "react";
import { FaChartLine } from "react-icons/fa";
import { RMappingCtrl } from "../rm-mapping";
import { MDBDataTable } from "mdbreact";
import Select from "react-select";

const RmMapping = () => {
  const [rmList, setRmList] = useState([]);
  const [rm, setRm] = useState("");
  const [rmClients, setRmClients] = useState([]);

  //dropdown related state
  const [nameOrPanList, setNameOrPanList] = useState([]);
  const [applicant, setApplicant] = useState("");
  const [nameOrPanValue, setNameOrPanValue] = useState("");

  useEffect(() => {
    RMappingCtrl.getRmUsers(setRmList);
  }, []);

  useEffect(() => {
    if (applicant) {
      const time = setTimeout(() => {
        //api call and set setNameOrPanList
        RMappingCtrl.searchNameOrPan(applicant, setNameOrPanList);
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
      },
      setRmClients
    );
  };

  const rmChangeHandler = (e) => {
    setRm(e);
    RMappingCtrl.rmClientList(e.label, setRmClients);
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
                isDisabled={!Boolean(rm)}
                onInputChange={(e) => setApplicant(e)}
                inputValue={applicant}
                options={nameOrPanList}
                value={nameOrPanValue}
                onChange={setNameOrPanValue}
              />
            </div>

            <div className="col-12 col-md-2 align-self-center mt-4">
              <button
                onClick={onMap}
                className="bg-gradient-primary text-white p-2 custom-button padding-btn "
                disabled={!nameOrPanValue}
              >
                Map
              </button>
            </div>
          </div>

          {rmClients.length > 0 && (
            <div className="row mt-5 table-shadow bg-white p-2">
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
                    {rmClients.map((el,i) => (
                      <tr>
                        <td>{i+1}</td>
                        <td>{el.CLIENTNAME}</td>
                        <td>{el.PAN}</td>
                        <td>{el.ENTRY_DATE}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            </div>
          )}
        </div>
      </main>
    </>
  );
};
export default RmMapping;
