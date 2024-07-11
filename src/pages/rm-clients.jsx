import React, { useEffect, useState } from "react";
import { FaChartLine } from "react-icons/fa";
import { RMClientsCTRL } from "../rm-clients/rm-cllients";
import {ExcelDownloader} from "../uploader/excel-downloader"

const RMCLIENTS = () => {
  const [rmClients, setRmClients] = useState([]);

  useEffect(() => {
    RMClientsCTRL.getClientList(setRmClients);
  }, []);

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
                      RM Clients
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {rmClients.length > 0 && (
            <div className="row mt-5 table-shadow bg-white p-2">
              <div className="col-lg-12">
                <button className="btn btn-success" onClick={()=>ExcelDownloader.ExportToExcel(rmClients,"rm-clients")}>Export excel</button>
              </div>

              <section className="upload-recm ">
                <table className="table" id="printedData">
                  <thead>
                    <tr>
                      <th>Sr.No</th>
                      <th>CLIENTNAME</th>
                      <th>RM</th>
                      <th>PAN</th>
                      <th>RMID</th>
                      <th>MOBILE</th>
                      <th>EMAIL</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rmClients.map((el, i) => (
                      <tr>
                        <td>{i + 1}</td>
                        <td>{el.CLIENTNAME}</td>
                        <td>{el.RM}</td>
                        <td>{el.PAN}</td>
                        <td>{el.RMID}</td>
                        <td>{el.MOBILE}</td>
                        <td>{el.EMAIL}</td>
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
export default RMCLIENTS;
