import { React, useState, useEffect } from "react";
import { FaDatabase } from "react-icons/fa";
import "react-tabs/style/react-tabs.css";
import Select from "react-select";
import { ProdigyUser } from "../prodigy-user";
import { ExcelDownloader } from "../uploader/excel-downloader";
import AreYouSure from "../components/are-you-sure";

const User = () => {
  const [applicant, setApplicant] = useState("");
  const [nameOrPanList, setNameOrPanList] = useState([]);
  const [nameOrPanValue, setNameOrPanValue] = useState("");
  const [users, setUsers] = useState([]);
  const [userDetails, setUserDetails] = useState("");
  const [show, setShow] = useState(false);
  const [downloadFileType, setDownloadFileType] = useState("");

  useEffect(() => {
    ProdigyUser.getUsers(setUsers);
  }, []);

  useEffect(() => {
    if (applicant) {
      const time = setTimeout(() => {
        //api call and set setNameOrPanList
        ProdigyUser.searchUserViaNameAndEmail(applicant, setNameOrPanList);
      }, 500);
      return () => clearTimeout(time);
    }
  }, [applicant]);

  const getClientDetails = (e) => {
    setNameOrPanValue(e);
    ProdigyUser.getUserDetailsByEmail(e.value, setUserDetails);
  };

  const attemptToDownload = (result) => {
    if (result && downloadFileType === "excel") {
      ExcelDownloader.ExportToExcel(users, "prodigy-pro");
    } else if (result && downloadFileType === "csv") {
      ExcelDownloader.ExportToCSV(users, "prodigy-pro");
    }
  };

  const openPopup = (fileType) => {
    setDownloadFileType(fileType);
    setShow(true);
  };

  return (
    <>
      <AreYouSure
        callBack={attemptToDownload}
        show={show}
        setShow={setShow}
        message="Are you sure want to download! "
      />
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
                      Prodigy Pro Users
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row justify-content-center ">
            <div className="col-12 ">
              <div className="row justify-content-center">
                <div className="row justify-content-center ">
                  <div className="my-5">
                    <div className="row justify-content-center">
                      <div className="col-6">
                        <h5 className="text-center">
                          Search by Name/Pan/Email
                        </h5>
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
                      <section className="upload-recm ">
                        <div className="container-fluid">
                          <div className="row">
                            {userDetails && (
                              <div className="col-md-12 bg-white p-lg-5 p-2 table-shadow mb-5">
                                <table className="table">
                                  <thead>
                                    <tr>
                                      <th>Name</th>
                                      <th>Email</th>
                                      <th>Address</th>
                                      <th>PAN</th>
                                      <th>Mobile No</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    <tr>
                                      <td>{userDetails.name}</td>
                                      <td>{userDetails.userEmail}</td>
                                      <td>{userDetails.address}</td>
                                      <td>{userDetails.PAN}</td>
                                      <td>{userDetails.mobileNo}</td>
                                      <td></td>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>
                            )}
                          </div>
                        </div>
                      </section>
                    </div>
                    <button
                      className="btn btn-primary"
                      onClick={() => openPopup("excel")}
                    >
                      Export Excel
                    </button>

                    <button
                      className="btn btn-primary"
                      onClick={() => openPopup("csv")}
                    >
                      Export CSV
                    </button>

                    <div className="col-12 table-shadow bg-white p-2">
                      <section className="upload-recm ">
                        <table className="table" id="printedData">
                          <thead>
                            <tr>
                              <th>Date</th>
                              <th>Name</th>
                              <th>Email</th>
                              <th>PAN</th>
                              <th>Mobile No</th>
                              <th>RM</th>
                              <th>IIN</th>
                              <th>IIN Details</th>
                            </tr>
                          </thead>
                          <tbody>
                            {users.map((el, i) => {
                              return (
                                <tr key={i}>
                                  <td>{el.createdAt}</td>
                                  <td>{el.name}</td>
                                  <td>{el.userEmail}</td>
                                  <td>{el.PAN}</td>
                                  <td>{el.mobileNo}</td>
                                  <td>{el.rm ? el.rm : "-"}</td>
                                  <td>
                                    {el.IIN ? (
                                      <span style={{ color: "green" }}>
                                        YES
                                      </span>
                                    ) : (
                                      <span style={{ color: "red" }}>NO</span>
                                    )}
                                  </td>
                                  <td>
                                    {el.IINdetail ? (
                                      <span style={{ color: "green" }}>
                                        YES
                                      </span>
                                    ) : (
                                      <span style={{ color: "red" }}>NO</span>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </section>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
export default User;
