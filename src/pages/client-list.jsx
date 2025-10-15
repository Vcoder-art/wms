import { useState, useEffect, useRef } from "react";
import { FaDatabase, FaEdit } from "react-icons/fa";
import "react-tabs/style/react-tabs.css";
import { ClientListCtrl } from "../client-list/client-list";
import DataNotFound from "../components/data-not-found";
import CheckboxModal from "../components/list-model";
import AreYouSure from "../components/are-you-sure";
import ProfileDetails from "../components/profile";
import toast from "react-hot-toast";
import ClientListActions from "../components/client-list-actions";
import ClientListTableHeader from "../components/client-list-table-header";
import ClientListPagination from "../components/client-list-pagination";
import Select from "react-select";
import EditUserModal from "../components/edit-client-list-user";

const { actions, showList, getRmUsers, Validations, updateUser } = ClientListCtrl

const ClientList = () => {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1); // current page
  const [selected, setSelected] = useState(showList.map((el) => el.value));
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [action, setAction] = useState("");
  const [mergingUser, setMergingUser] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [profileModal, setProfileModal] = useState(false);
  const [profileData, setProfileData] = useState("");
  const [trackActive, setTrackActive] = useState("")
  const [rmList, setRmList] = useState([]);
  const [rm, setRm] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [searchKey, setSearchKey] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [familyHeadUserid, setFamilyHeadUserid] = useState("")
  const [rmId, setRmId] = useState("");
  const [trigger, setTrigger] = useState(0);
  const [sortConfig, setSortConfig] = useState({ column: null, order: null });
  const [isUserUpdate, setIsUserUpdate] = useState(false);
  const [updateData, setUpdateData] = useState({
    email: "",
    add1: "",
    add2: "",
    add3: "",
    mobile: "",
    city: "",
    pincode: "",
    dob: ""
  })

  const headerRef = useRef()

  const topScrollRef = useRef(null);
  const tableScrollRef = useRef(null);

  useEffect(() => {
    const handleTopScroll = () => {
      tableScrollRef.current.scrollLeft = topScrollRef.current.scrollLeft;
    };
    const handleTableScroll = () => {
      topScrollRef.current.scrollLeft = tableScrollRef.current.scrollLeft;
    };
    const topScrollEl = topScrollRef.current;
    const tableScrollEl = tableScrollRef.current;
    topScrollEl.addEventListener("scroll", handleTopScroll);
    tableScrollEl.addEventListener("scroll", handleTableScroll);
    return () => {
      topScrollEl.removeEventListener("scroll", handleTopScroll);
      tableScrollEl.removeEventListener("scroll", handleTableScroll);
    };
  }, []);



  useEffect(() => {
    ClientListCtrl.getClientList(page, setUsers, setTotal, filters, isAdmin, familyHeadUserid, rmId, sortConfig);
  }, [page, trigger]);


  useEffect(() => {
    getRmUsers(setRmList);
  }, [])



  const [filters, setFilters] = useState({
    folioname: "",
    pan: "",
    address: "",
    gpan: "",
    userid: "",
    rm: "",
    familyHead: "",
    mobile: "",
    email: "",
    city: "",
    pincode: "",
    aum: ""
  });

  const initialLoad = () => {
    setFilters({
      folioname: "",
      pan: "",
      address: "",
      gpan: "",
      userid: "",
      rm: "",
      familyHead: "",
      mobile: "",
      email: "",
      city: "",
      pincode: "",
      aum: ""
    })
    if (page !== 1) {
      setPage(1)
    } else {
      setTrigger(p => p + 1)
    }
  };

  const handleSearchChange = (field, value) => {
    filters[field] = value
    setFilters({
      ...filters,
    });
  };

  const enterHandler = (e, key) => {
    if (e.key === "Enter") {
      setAction("");
      // setSelectedRows([]);
      // setSelectAll(false);
      if (page !== 1)
        setPage(1)
      setTrigger(prev => prev + 1)
    }
  };

  const resetUsers = () => {
    setAction("");
    setSelectedRows([]);
    setSelectAll(false);
    setTrackActive("");
    setRm("")
    setMergingUser("")
    setFamilyHeadUserid("")
    setRmId("")
    headerRef.current.clearFamilyHeadDropdown()
    headerRef.current.clearRmDropdown()
    initialLoad();
  };

  const reloader = () => {
    setAction("");
    setSelectedRows([]);
    setSelectAll(false);
    setTrackActive("");
    setRm("")
    initialLoad();
  }

  const handleRowSelect = (user, isChecked) => {
    const { active } = user
    if (trackActive === "") {
      setTrackActive(active);
    } else if (trackActive !== active) {
      toast.error(`Choose only ${trackActive ? "Active" : "Inactive"} data.`)
      return
    }

    if (isChecked) {
      setSelectedRows((prev) => [...prev, user]);
    }
    else {
      if (selectedRows.length == 1) {
        setTrackActive("")
      }
      setSelectedRows((prev) => prev.filter((prev_user) => prev_user.userid !== user.userid));
    }
  };

  const handleSelectAll = (e) => {
    ClientListCtrl.selectAll(e, users, setSelectAll, setSelectedRows)
  };

  const performAction = (result) => {
    ClientListCtrl.performActions(result, action, mergingUser, selectedRows, reloader, rm)
  }

  const applyAction = () => {
    const result = Validations(mergingUser, action, rm, selectedRows);
    if (!result.status) {
      toast.error(result.message);
      return;
    }
    setConfirm(true)
  }

  const exportExcel = () => {
    if (Object.values(filters).every(value => value === "")) {
      ClientListCtrl.exportClientList(isAdmin, sortConfig)
    } else {
      ClientListCtrl.exportClientList(isAdmin, sortConfig, filters)
    }
  }

  const isAdminHandler = (e) => {
    setIsAdmin(e.target.checked)
    if (page === 1)
      return setTrigger(p => p + 1);
    setPage(1)
  }

  const familyHeadSearchHandler = (userid) => {
    setFamilyHeadUserid(userid)
    setPage(1)
    setTrigger(p => p + 1)
  }

  const rmSearchHandler = (rmId) => {
    setRmId(rmId);
    if (page === 1)
      return setTrigger(p => p + 1);
    setPage(1)
  }

  const clearRm = () => {
    setRm("")
    setAction("")
  }

  let handleSortChange = ({ column, order }) => {
    setSortConfig({ column, order });
    if (page === 1)
      return setTrigger(p => p + 1);
    setPage(1)
  }

  let clearSearched = (fieldName) => {
    filters[fieldName] = "";
    if (fieldName == "rm") {
      headerRef.current.clearRmDropdown()
      setRmId("")
    } else if (fieldName == "familyHead") {
      headerRef.current.clearFamilyHeadDropdown()
      setFamilyHeadUserid("")
    }

    if (page === 1)
      return setTrigger(p => p + 1);
    setPage(1)
  }

  const openUserUpdateModal = (initialData) => {
    setIsUserUpdate(true);
    setUpdateData(initialData)
  }

  const closeUserUpdateModal = () => {
    setIsUserUpdate(false)
    setUpdateData({
      email: "",
      add1: "",
      add2: "",
      add3: "",
      mobile: "",
      city: "",
      pincode: "",
      dob: ""
    })
  }

  const submitEditForm = (form) => {
    updateUser({
      email: form.email,
      add1: form.add1,
      add2: form.add2,
      add3: form.add3,
      mobile: form.mobile,
      userid: form.userid,
      city: form.city,
      pincode: form.pincode,
      dob: new Date(form.dob).toISOString()
    }, resetUpdatedObjects)
  }

  const resetUpdatedObjects = (form) => {
    const user = users.find((el) => el.userid === form.userid)
    if (user) {
      user.email = form.email;
      user.add1 = form.add1;
      user.add2 = form.add2;
      user.add3 = form.add3;
      user.mobile = form.mobile;
      user.city = form.city;
      user.pincode = form.pincode;
      user.dob = new Date(form.dob).toISOString()
      setUsers([...users])
    }
  }

  const parseDate = (date) => {

    if (date) {
      try {
        const formatted = new Date(date).toLocaleDateString("en-GB");
        return formatted;
      } catch (Err) {
        return date
      }
    }
  }


  return (
    <>
      <AreYouSure
        callBack={performAction}
        message={"Are you sure."}
        setShow={setConfirm}
        show={confirm}
      />
      <ProfileDetails
        setShow={setProfileModal}
        data={profileData}
        show={profileModal}
      />
      <EditUserModal
        handleClose={closeUserUpdateModal}
        show={isUserUpdate}
        handleSave={submitEditForm}
        initialData={updateData}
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


                    <div class="form-check form-switch">
                      <input onChange={isAdminHandler} class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckChecked" />
                      <label class="form-check-label" for="flexSwitchCheckChecked">Show Family Heads only</label>
                    </div>

                    <span>Selected count - <span className="fw-bold">{selectedRows.length}</span></span><br />

                    {/* {action && <><span>Action - <span className="fw-bold">{action.toUpperCase()}</span></span><br /></>}
                    {mergingUser && <span> Selected user - <span className="fw-bold">{mergingUser.folioname}</span></span>} */}

                    <div className="col-12 table-shadow bg-white p-2">


                      <section className="upload-recm ">
                        <div className="row justify-content-between">

                          <div className="col-md-3">

                            {selectedRows.length > 0 && action !== actions.setRelationshipManager && (
                              <ClientListActions actions={actions} action={action} setMergingUser={setMergingUser} setAction={setAction} selectedRows={selectedRows} setConfirm={setConfirm} />
                            )}



                            {action === actions.setRelationshipManager && (<>

                              <label htmlFor="applicant">
                                <div className="d-flex wmsw_fit_content mb-2">
                                  <span className="text-white px-1 rounded_setwms_tbn_client_list">
                                    {/* {amcValue.label} */}
                                    {action}
                                  </span>
                                  <span
                                    className="text-white px-1 xx_btn_wmsradio"
                                    style={{ cursor: "pointer" }}
                                    onClick={clearRm}
                                  >
                                    X
                                  </span>
                                </div>
                              </label>

                              <Select placeholder="RMs" className="client-list-select" options={rmList} value={rm} onChange={(e) => {
                                setAction(actions.setRelationshipManager);
                                setRm(e)
                              }} />
                            </>)}




                          </div>

                          <div className="col-md-3 align-self-center">
                            {action ? (
                              // <div>
                              <button
                                className="btn btn-success set-padding-font"
                                onClick={applyAction}

                              >
                                Apply
                              </button>
                              // </div>
                            ) : null}

                          </div>


                          <div className="col-md-6 align-self-center">
                            <div className="d-flex gap-2 justify-content-end">
                              <button
                                className="btn btn-primary mb-2 set-padding-font"
                                disabled={(users.length < 1) || action}
                                onClick={exportExcel}
                              >
                                Export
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

                        <div
                          ref={topScrollRef}
                          className="table-scrollbar-top mb-2"
                          style={{
                            overflowX: "auto",
                            overflowY: "hidden",
                            height: 16,
                            backgroundColor: "#f8f9fa",
                          }}
                        >
                          <div style={{ width: 4000, height: 1 }}></div>
                        </div>

                        <div
                          ref={tableScrollRef}
                          style={{ maxHeight: 400, overflowY: "auto", overflowX: "hidden" }}
                        >


                          <table className="custom-table scroll_set_wms_bfc" id="printedData">
                            <ClientListTableHeader
                              ref={headerRef}
                              action={action}
                              enterHandler={enterHandler}
                              filters={filters}
                              handleSearchChange={handleSearchChange}
                              handleSelectAll={handleSelectAll}
                              resetUsers={resetUsers}
                              selectAll={selectAll}
                              selected={selected}
                              setFamilyHeadUserid={setFamilyHeadUserid}
                              familyHeadSearchHandler={familyHeadSearchHandler}
                              rmList={rmList}
                              rmSearchHandler={rmSearchHandler}
                              handleSortChange={handleSortChange}
                              sortConfig={sortConfig}
                              clearSearched={clearSearched}
                            />
                            <tbody>

                              {(action === actions.mergeDuplicate || action === actions.setFamilyHead)
                                && selectedRows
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
                                        <td><FaEdit className="opacity-25" /></td>
                                        {selected.includes("folioname") ? (
                                          <td className={el.active ? "link" : ""} onClick={() => {
                                            if (el.active) {
                                              setProfileData(el);
                                              setProfileModal(true);
                                            }
                                          }} >
                                            {el.folioname}
                                          </td>
                                        ) : null}

                                        {selected.includes("pan") ? (
                                          <td>{el.pan}</td>
                                        ) : null}

                                        {selected.includes("rm") ? (
                                          <td>{el.rm}</td>
                                        ) : null}

                                        {selected.includes("familyHead") ? (
                                          <td>{el.familyhead}</td>
                                        ) : null}

                                        {selected.includes("userid") ? (
                                          <td>{el.userid}</td>
                                        ) : null}


                                        {selected.includes("add1") ? (
                                          <td
                                            title={el.add1}
                                            style={{
                                              maxWidth: 200,
                                              whiteSpace: "nowrap",
                                              overflow: "hidden",
                                              textOverflow: "ellipsis"
                                            }}
                                          >
                                            {el.add1}
                                          </td>
                                        ) : null}


                                        {selected.includes("city") ? (
                                          <td>{el.city}</td>
                                        ) : null}

                                        {selected.includes("pincode") ? (
                                          <td>{el.pincode}</td>
                                        ) : null}





                                        {selected.includes("mobile") ? (
                                          <td>{el.mobile}</td>
                                        ) : null}

                                        {selected.includes("email") ? (
                                          <td>{el.email}</td>
                                        ) : null}


                                        {selected.includes("gpan") ? (
                                          <td>{el.gpan}</td>
                                        ) : null}

                                        {selected.includes("dob") ? (
                                          <td>{parseDate(el.dob)}</td>
                                        ) : null}


                                        {selected.includes("createdate") ? (
                                          <td>{new Date(el.createdate).toLocaleDateString("en-GB")}</td>
                                        ) : null}

                                        {selected.includes("aum") ? (
                                          <td>{el.aum}</td>
                                        ) : null}

                                      </tr>
                                    );
                                  })}

                              {action === "" && users.map((el, i) => {
                                return (
                                  <tr key={i}>
                                    <td>
                                      <input
                                        type="checkbox"
                                        className="form-check-input"
                                        checked={selectedRows.some((user => user.userid === el.userid))}
                                        onChange={(e) =>
                                          handleRowSelect(
                                            el,
                                            e.target.checked,
                                          )
                                        }
                                      />
                                    </td>
                                    <td className="red-client fw-bold">
                                      {i + 1}.
                                    </td>
                                    <td><FaEdit className="edit-icon" onClick={() => openUserUpdateModal(el)} /></td>
                                    {selected.includes("folioname") ? (
                                      <td
                                        className={el.active ? "link" : ""}

                                        onClick={() => {
                                          if (el.active) {
                                            setProfileData(el);
                                            setProfileModal(true);
                                          }

                                        }}
                                      >
                                        {el.folioname}
                                      </td>
                                    ) : null}

                                    {selected.includes("pan") ? (
                                      <td>{el.pan}</td>
                                    ) : null}

                                    {selected.includes("rm") ? (
                                      <td>{el.rm}</td>
                                    ) : null}

                                    {selected.includes("familyHead") ? (
                                      <td>{el.familyhead}</td>
                                    ) : null}

                                    {selected.includes("userid") ? (
                                      <td>{el.userid}</td>
                                    ) : null}

                                    {selected.includes("add1") ? (
                                      <td
                                        title={el.add1}
                                        style={{
                                          maxWidth: 200,
                                          whiteSpace: "nowrap",
                                          overflow: "hidden",
                                          textOverflow: "ellipsis"
                                        }}
                                      >
                                        {el.add1}
                                      </td>
                                    ) : null}

                                    {selected.includes("city") ? (
                                      <td>{el.city}</td>
                                    ) : null}

                                    {selected.includes("pincode") ? (
                                      <td>{el.pincode}</td>
                                    ) : null}


                                    {selected.includes("mobile") ? (
                                      <td>{el.mobile}</td>
                                    ) : null}

                                    {selected.includes("email") ? (
                                      <td>{el.email}</td>
                                    ) : null}

                                    {selected.includes("gpan") ? (
                                      <td>{el.gpan}</td>
                                    ) : null}

                                    {selected.includes("dob") ? (
                                      <td>{parseDate(el.dob)}</td>
                                    ) : null}


                                    {selected.includes("createdate") ? (
                                      <td>{new Date(el.createdate).toLocaleDateString("en-GB")}</td>
                                    ) : null}

                                    {selected.includes("aum") ? (
                                      <td>{el.aum}</td>
                                    ) : null}

                                  </tr>
                                );
                              })}

                              {(action === actions.setRelationshipManager || actions.disable === action || actions.enable === action) && selectedRows.map((el, i) => {
                                return (
                                  <tr key={i}>
                                    <td>
                                      {/* <input
                                      type="checkbox"
                                      className="form-check-input"
                                      checked={selectedRows.includes(
                                        el.userid
                                      )}
                                      onChange={(e) =>
                                        handleRowSelect(
                                          el.userid,
                                          e.target.checked,
                                          el.active
                                        )
                                      }
                                    /> */}
                                    </td>
                                    <td className="red-client fw-bold">
                                      {i + 1}.
                                    </td>
                                    <td> <FaEdit className="opacity-25" /></td>
                                    {selected.includes("folioname") ? (
                                      <td
                                        className={el.active ? "link" : ""}

                                        onClick={() => {
                                          if (el.active) {
                                            setProfileData(el);
                                            setProfileModal(true);
                                          }

                                        }}
                                      >
                                        {el.folioname}
                                      </td>
                                    ) : null}

                                    {selected.includes("pan") ? (
                                      <td>{el.pan}</td>
                                    ) : null}

                                    {selected.includes("rm") ? (
                                      <td>{el.rm}</td>
                                    ) : null}

                                    {selected.includes("familyHead") ? (
                                      <td>{el.familyhead}</td>
                                    ) : null}

                                    {selected.includes("userid") ? (
                                      <td>{el.userid}</td>
                                    ) : null}


                                    {selected.includes("add1") ? (
                                      <td
                                        title={el.add1}
                                        style={{
                                          maxWidth: 200,
                                          whiteSpace: "nowrap",
                                          overflow: "hidden",
                                          textOverflow: "ellipsis"
                                        }}
                                      >
                                        {el.add1}
                                      </td>
                                    ) : null}


                                    {selected.includes("city") ? (
                                      <td>{el.city}</td>
                                    ) : null}

                                    {selected.includes("pincode") ? (
                                      <td>{el.pincode}</td>
                                    ) : null}




                                    {selected.includes("mobile") ? (
                                      <td>{el.mobile}</td>
                                    ) : null}

                                    {selected.includes("email") ? (
                                      <td>{el.email}</td>
                                    ) : null}


                                    {selected.includes("gpan") ? (
                                      <td>{el.gpan}</td>
                                    ) : null}

                                    {selected.includes("dob") ? (
                                      <td>{parseDate(el.dob)}</td>
                                    ) : null}


                                    {selected.includes("createdate") ? (
                                      <td>{new Date(el.createdate).toLocaleDateString("en-GB")}</td>
                                    ) : null}

                                    {selected.includes("aum") ? (
                                      <td>{el.aum}</td>
                                    ) : null}

                                  </tr>
                                );
                              })}


                            </tbody>
                          </table>
                          {users.length === 0 ? <DataNotFound /> : null}
                        </div>



                        {!action && <ClientListPagination page={page} setPage={setPage} total={total} />}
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
