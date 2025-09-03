import {useState, useEffect } from "react";
import { FaDatabase } from "react-icons/fa";
import "react-tabs/style/react-tabs.css";
import { ProdigyUser,data } from "../prodigy-new-user";
import { ExcelDownloader } from "../uploader/excel-downloader";
import AreYouSure from "../components/are-you-sure";
import {MDBDataTable} from "mdbreact"

const ProdigyProNewUser = () => {
  const [applicant, setApplicant] = useState("");
  const [nameOrPanList, setNameOrPanList] = useState([]);
  const [nameOrPanValue, setNameOrPanValue] = useState("");
  const [users, setUsers] = useState(data);
  const [userDetails, setUserDetails] = useState("");
  const [show, setShow] = useState(false);
  const [downloadFileType, setDownloadFileType] = useState("");

  useEffect(() => {
    ProdigyUser.getUsers((data)=>setUsers({...users,rows:data}));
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
                        <MDBDataTable
                          data={users}
                          responsive
                          entries={100}
                        />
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
export default ProdigyProNewUser;
