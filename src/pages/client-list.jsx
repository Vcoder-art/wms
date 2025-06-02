import { React, useState, useEffect } from "react";
import { FaDatabase } from "react-icons/fa";
import "react-tabs/style/react-tabs.css";
import { ClientListCtrl } from "../client-list/client-list";
import { ExcelDownloader } from "../uploader/excel-downloader";
import DataNotFound from "../components/data-not-found";
import CheckboxModal from "../components/list-model";
import AreYouSure from "../components/are-you-sure";
import ProfileDetails from "../components/profile";

const showList = [
  { label: "Folioname", value: "folioname" },
  { label: "Pan", value: "pan" },
  { label: "Address", value: "add1" },
  { label: "GPAN", value: "gpan" },
  { label: "USER_ID", value: "userid" },
  { label: "RM", value: "rm" },
  { label: "FamilyHead", value: "familyHead" },
];

const ClientList = () => {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1); // current page
  const [limit] = useState(100); // items per page
  const [selected, setSelected] = useState(showList.map((el) => el.value));
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [action, setAction] = useState("");
  const [mergingUser, setMergingUser] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [profileModal, setProfileModal] = useState(false);
  const [profileData, setProfileData] = useState("");

  const [filters, setFilters] = useState({
    folioname: "",
    pan: "",
    address: "",
    gpan: "",
    userid: "",
    rm: "",
    familyHead: "",
  });

  useEffect(() => {
    initialLoad();
  }, [page]);

  const initialLoad = () => {
    ClientListCtrl.getClientList(page, setUsers, setTotal, "", "");
  };

  const handleSearchChange = (field, value) => {
    setFilters({
      folioname: field === "folioname" ? value : "",
      pan: field === "pan" ? value : "",
      address: field === "address" ? value : "",
      gpan: field === "gpan" ? value : "",
      userid: field === "userid" ? value : "",
      rm: field === "rm" ? value : "",
      familyHead: field === "familyHead" ? value : "",
    });
  };

  const enterHandler = (e, key) => {
    if (e.key === "Enter") {
      setAction("");
      setSelectedRows([]);
      setSelectAll(false);
      ClientListCtrl.getClientList(page, setUsers, setTotal, filters[key], key);
    }
  };

  const resetUsers = () => {
    initialLoad();
    setFilters({
      folioname: "",
      pan: "",
      address: "",
      gpan: "",
      userid: "",
      rm: "",
      familyHead: "",
    });
    setAction("");
    setSelectedRows([]);
    setSelectAll(false);
  };

  const handleRowSelect = (userId, isChecked) => {
    if (isChecked) {
      setSelectedRows((prev) => [...prev, userId]);
    } else {
      setSelectedRows((prev) => prev.filter((id) => id !== userId));
    }
  };

  const handleSelectAll = (e) => {
    const isChecked = e.target.checked;
    setSelectAll(isChecked);
    if (isChecked) {
      setSelectedRows(users.map((el) => el.userid));
    } else {
      setSelectedRows([]);
    }
  };

  const mergeClient = (result) => {
    if (result) {
      ClientListCtrl.merginClient(
        {
          seletedId: mergingUser.userid,
          mergingIds: selectedRows.filter((el) => el != mergingUser.userid),
        },
        resetUsers
      );
    } else {
      setConfirm(false);
    }
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <>
      <AreYouSure
        callBack={mergeClient}
        message={"Are you sure want to merge client."}
        setShow={setConfirm}
        show={confirm}
      />
      <ProfileDetails
        setShow={setProfileModal}
        data={profileData}
        show={profileModal}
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
                      Client List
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
                    <div className="col-12 table-shadow bg-white p-2">
                      <section className="upload-recm ">
                        <div className="row justify-content-between">
                          <div className="col-md-3">
                            {selectedRows.length > 0 && (
                              <div>
                                <div className="d-flex gap-2">
                                  <select
                                    className="form-control"
                                    onChange={(e) => setAction(e.target.value)}
                                  >
                                    <option value={""}>Actions</option>
                                    <option
                                      disabled={selectedRows.length < 2}
                                      value={"merge-duplicate"}
                                    >
                                      Merge Duplicate
                                    </option>
                                    <option value={"disable"}>Disable</option>
                                    <option value={"enable"}>Enable</option>
                                  </select>
                                  {mergingUser ? (
                                    <div>
                                      <button
                                        className="btn btn-success set-padding-font"
                                        onClick={() => setConfirm(true)}
                                      >
                                        Apply
                                      </button>
                                    </div>
                                  ) : null}
                                </div>
                              </div>
                            )}
                          </div>
                          <div className="col-md-6 align-self-center">
                            <div className="d-flex gap-2 justify-content-end">
                              <button
                                className="btn btn-primary mb-2 set-padding-font"
                                disabled={users.length < 1}
                                onClick={() =>
                                  ExcelDownloader.ExportToExcel(users, "search")
                                }
                              >
                                Export search
                              </button>
                              <button
                                className="btn btn-primary mb-2 set-padding-font"
                                onClick={() =>
                                  ClientListCtrl.exportClientList()
                                }
                              >
                                Export all
                              </button>

                              {users.length > 0 && (
                                <CheckboxModal
                                  showList={showList}
                                  selected={selected}
                                  setSelected={setSelected}
                                />
                              )}
                            </div>
                          </div>
                        </div>
                        <table className="custom-table" id="printedData">
                          <thead className="set-cl-sticky">
                            <tr>
                              <th>
                                <input
                                  disabled={action != ""}
                                  type="checkbox"
                                  className="form-check-input"
                                  checked={selectAll}
                                  onChange={handleSelectAll}
                                />
                              </th>
                              <th>S.No</th>

                              {selected.includes("folioname") ? (
                                <th className="position-relative">
                                  Folioname
                                  <input
                                    type="text"
                                    className="form-control form-control-sm"
                                    placeholder="Search Name"
                                    value={filters.folioname}
                                    onChange={(e) =>
                                      handleSearchChange(
                                        "folioname",
                                        e.target.value
                                      )
                                    }
                                    onKeyDown={(e) =>
                                      enterHandler(e, "folioname")
                                    }
                                  />
                                  <div
                                    className="icon_absoluteset"
                                    onClick={resetUsers}
                                  >
                                    <b>X</b>
                                  </div>
                                </th>
                              ) : null}

                              {selected.includes("pan") ? (
                                <th className="position-relative">
                                  PAN
                                  <input
                                    type="text"
                                    className="form-control form-control-sm"
                                    placeholder="Search Pan"
                                    value={filters.pan}
                                    onChange={(e) =>
                                      handleSearchChange("pan", e.target.value)
                                    }
                                    onKeyDown={(e) => enterHandler(e, "pan")}
                                  />
                                  <div
                                    className="icon_absoluteset"
                                    onClick={resetUsers}
                                  >
                                    <b>X</b>
                                  </div>
                                </th>
                              ) : null}
                              {selected.includes("add1") ? (
                                <th className="position-relative">
                                  ADD1
                                  <input
                                    type="text"
                                    className="form-control form-control-sm"
                                    placeholder="Search Address"
                                    value={filters.address}
                                    onChange={(e) =>
                                      handleSearchChange(
                                        "address",
                                        e.target.value
                                      )
                                    }
                                    onKeyDown={(e) =>
                                      enterHandler(e, "address")
                                    }
                                  />
                                  <div
                                    className="icon_absoluteset"
                                    onClick={resetUsers}
                                  >
                                    <b>X</b>
                                  </div>
                                </th>
                              ) : null}

                              {selected.includes("gpan") ? (
                                <th className="position-relative">
                                  GPAN
                                  <input
                                    type="text"
                                    className="form-control form-control-sm"
                                    placeholder="Search GPAN"
                                    value={filters.gpan}
                                    onChange={(e) =>
                                      handleSearchChange("gpan", e.target.value)
                                    }
                                    onKeyDown={(e) => enterHandler(e, "gpan")}
                                  />
                                  <div
                                    className="icon_absoluteset"
                                    onClick={resetUsers}
                                  >
                                    <b>X</b>
                                  </div>
                                </th>
                              ) : null}

                              {selected.includes("userid") ? (
                                <th className="position-relative">
                                  USERID
                                  <input
                                    type="text"
                                    className="form-control form-control-sm"
                                    placeholder="Search UserId"
                                    value={filters.userid}
                                    onChange={(e) =>
                                      handleSearchChange(
                                        "userid",
                                        e.target.value
                                      )
                                    }
                                    onKeyDown={(e) => enterHandler(e, "userid")}
                                  />
                                  <div
                                    className="icon_absoluteset"
                                    onClick={resetUsers}
                                  >
                                    <b>X</b>
                                  </div>
                                </th>
                              ) : null}

                              {selected.includes("rm") ? (
                                <th className="position-relative">
                                  RM
                                  <input
                                    type="text"
                                    className="form-control form-control-sm"
                                    placeholder="Search RM"
                                    value={filters.rm}
                                    onChange={(e) =>
                                      handleSearchChange("rm", e.target.value)
                                    }
                                    onKeyDown={(e) => enterHandler(e, "rm")}
                                  />
                                  <div
                                    className="icon_absoluteset"
                                    onClick={resetUsers}
                                  >
                                    <b>X</b>
                                  </div>
                                </th>
                              ) : null}

                              {selected.includes("familyHead") ? (
                                <th className="position-relative">
                                  Family Head
                                  <input
                                    type="text"
                                    className="form-control form-control-sm"
                                    placeholder="Search FamilyHead"
                                    value={filters.familyHead}
                                    onChange={(e) =>
                                      handleSearchChange(
                                        "familyHead",
                                        e.target.value
                                      )
                                    }
                                    onKeyDown={(e) =>
                                      enterHandler(e, "familyHead")
                                    }
                                  />
                                  <div
                                    className="icon_absoluteset"
                                    onClick={resetUsers}
                                  >
                                    <b>X</b>
                                  </div>
                                </th>
                              ) : null}
                            </tr>
                          </thead>
                          <tbody>
                            {action === "merge-duplicate"
                              ? users
                                  .filter((user) =>
                                    selectedRows.includes(user.userid)
                                  )
                                  .map((el, i) => {
                                    return (
                                      <tr key={i}>
                                        <td>
                                          <input
                                            type="radio"
                                            className="form-check-input"
                                            name="merge"
                                            onChange={(e) => setMergingUser(el)}
                                          />
                                        </td>
                                        <td className="red-client fw-bold">
                                          {i + 1}.
                                        </td>
                                        {selected.includes("folioname") ? (
                                          <td className="link">
                                            {el.folioname}
                                          </td>
                                        ) : null}

                                        {selected.includes("pan") ? (
                                          <td>{el.pan}</td>
                                        ) : null}

                                        {selected.includes("add1") ? (
                                          <td>{el.add1}</td>
                                        ) : null}

                                        {selected.includes("gpan") ? (
                                          <td>{el.gpan}</td>
                                        ) : null}

                                        {selected.includes("userid") ? (
                                          <td>{el.userid}</td>
                                        ) : null}

                                        {selected.includes("rm") ? (
                                          <td>{el.rm}</td>
                                        ) : null}

                                        {selected.includes("familyHead") ? (
                                          <td>{el.familyHead}</td>
                                        ) : null}
                                      </tr>
                                    );
                                  })
                              : users.map((el, i) => {
                                  return (
                                    <tr key={i}>
                                      <td>
                                        <input
                                          type="checkbox"
                                          className="form-check-input"
                                          checked={selectedRows.includes(
                                            el.userid
                                          )}
                                          onChange={(e) =>
                                            handleRowSelect(
                                              el.userid,
                                              e.target.checked
                                            )
                                          }
                                        />
                                      </td>
                                      <td className="red-client fw-bold">
                                        {i + 1}.
                                      </td>
                                      {selected.includes("folioname") ? (
                                        <td
                                          className="link"
                                          onClick={() => {
                                            setProfileData(el);
                                            setProfileModal(true);
                                          }}
                                        >
                                          {el.folioname}
                                        </td>
                                      ) : null}

                                      {selected.includes("pan") ? (
                                        <td>{el.pan}</td>
                                      ) : null}

                                      {selected.includes("add1") ? (
                                        <td>{el.add1}</td>
                                      ) : null}

                                      {selected.includes("gpan") ? (
                                        <td>{el.gpan}</td>
                                      ) : null}

                                      {selected.includes("userid") ? (
                                        <td>{el.userid}</td>
                                      ) : null}

                                      {selected.includes("rm") ? (
                                        <td>{el.rm}</td>
                                      ) : null}

                                      {selected.includes("familyHead") ? (
                                        <td>{el.familyHead}</td>
                                      ) : null}
                                    </tr>
                                  );
                                })}
                          </tbody>
                        </table>

                        {users.length === 0 ? <DataNotFound /> : null}
                        <div
                          className="pagination-controls"
                          style={{ marginTop: "20px", textAlign: "center" }}
                        >
                          <button
                            onClick={() => setPage((p) => Math.max(p - 1, 1))}
                            disabled={page === 1}
                          >
                            Prev
                          </button>

                          <span style={{ margin: "0 10px" }}>
                            Page {page} of {totalPages}
                          </span>

                          <button
                            onClick={() =>
                              setPage((p) => Math.min(p + 1, totalPages))
                            }
                            disabled={page === totalPages || total === 0}
                          >
                            Next
                          </button>
                          <span className="ms-5 bold fw-bold">
                            Total - <span className="red-client">{total}</span>{" "}
                            Users
                          </span>
                        </div>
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
export default ClientList;
