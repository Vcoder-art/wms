import { useState, useEffect } from "react";
import { FaDatabase } from "react-icons/fa";
import "react-tabs/style/react-tabs.css";
import { ProdigyUser, data } from "../prodigy-new-user";
import { ExcelDownloader } from "../uploader/excel-downloader";
import AreYouSure from "../components/are-you-sure";
import { MDBDataTable } from "mdbreact";

const ProdigyProNewUser = () => {
  const [users, setUsers] = useState(data);
  const [allUsers, setAllUsers] = useState(data); // keep original list
  const [show, setShow] = useState(false);
  const [downloadFileType, setDownloadFileType] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | non-active | non-verified

  // ✅ Utility to assign serial numbers
  const assignSno = (rows) =>
    rows.map((u, index) => ({
      ...u,
      sno: index + 1,
    }));

  // Fetch users from API
  useEffect(() => {
    ProdigyUser.getUsers((fetchedData) => {
      setUsers({ ...users, rows: fetchedData });
      setAllUsers({ ...users, rows: fetchedData });
    });
  }, []);

  // Handle filter change
  useEffect(() => {
    if (!allUsers?.rows) return;

    let filteredRows = allUsers.rows;

    if (filter === "active") {
      filteredRows = allUsers.rows.filter(
        (u) => u.nomination === true && u.isVerified === true
      );
    } else if (filter === "non-active") {
      filteredRows = allUsers.rows.filter(
        (u) => u.nomination === false && u.isVerified === true
      );
    } else if (filter === "non-verified") {
      filteredRows = allUsers.rows.filter((u) => u.isVerified === false);
    }

    // ✅ Always regenerate sno after filtering
    const rowsWithSno = assignSno(filteredRows);

    setUsers({
      ...allUsers,
      rows: rowsWithSno,
    });
  }, [filter, allUsers]);

  const attemptToDownload = (result) => {
    if (result && downloadFileType === "excel") {
      ExcelDownloader.ExportToExcel(users.rows, "prodigy-pro");
    } else if (result && downloadFileType === "csv") {
      ExcelDownloader.ExportToCSV(users.rows, "prodigy-pro");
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
                  <div className="page-header ms-2 d-flex justify-content-between align-items-center">
                    <h3 className="page-title d-flex align-items-center">
                      <span className="page-title-icon bg-gradient-primary text-white me-2 rounded-circle p-2">
                        <FaDatabase size="20" />
                      </span>
                      Prodigy Pro Users
                    </h3>

                    {/* Export buttons */}
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-outline-success btn-sm"
                        onClick={() => openPopup("excel")}
                      >
                        Export Excel
                      </button>
                      <button
                        className="btn btn-outline-primary btn-sm"
                        onClick={() => openPopup("csv")}
                      >
                        Export CSV
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Radio Buttons */}
          <div className="container-fluid my-3">
            <div className="bg-white p-3 rounded shadow-sm d-flex gap-4 justify-content-center">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="filter"
                  id="all"
                  checked={filter === "all"}
                  onChange={() => setFilter("all")}
                />
                <label className="form-check-label" htmlFor="all">
                  All Clients
                </label>
              </div>

              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="filter"
                  id="active"
                  checked={filter === "active"}
                  onChange={() => setFilter("active")}
                />
                <label className="form-check-label" htmlFor="active">
                  Active Clients
                </label>
              </div>

              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="filter"
                  id="non-active"
                  checked={filter === "non-active"}
                  onChange={() => setFilter("non-active")}
                />
                <label className="form-check-label" htmlFor="non-active">
                  In-Active Clients
                </label>
              </div>

              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="filter"
                  id="non-verified"
                  checked={filter === "non-verified"}
                  onChange={() => setFilter("non-verified")}
                />
                <label className="form-check-label" htmlFor="non-verified">
                  Non-Verified Clients
                </label>
              </div>
            </div>
          </div>

          {/* Data Table */}
          <div className="row justify-content-center">
            <div className="col-12 table-shadow bg-white p-3">
              <MDBDataTable data={users} responsive entries={100} />
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default ProdigyProNewUser;
