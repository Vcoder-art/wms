import React, { useEffect, useState } from "react";
import { FaChartLine } from "react-icons/fa";
import { RMCreator } from "../rm-creator/rm-creator";
import { FaEdit, FaTrash } from "react-icons/fa";
import AreYouSure from "../components/are-you-sure";
import { RMappingCtrl } from "../rm-mapping"
import { ExcelDownloader } from "../uploader/excel-downloader";

const CreateRm = () => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [rmList, setRmList] = useState([]);
  const [show, setShow] = useState(false);
  const [editObject, setEditObject] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [RMID, setRMID] = useState("");
  const [password, setPassword] = useState("");
  const [rmId, setRmId] = useState("")

  //for unmapped rm list
  const [unmappedRMList, setUnmappedRMList] = useState([]);


  useEffect(() => {
    RMCreator.getRmUsers(setRmList);
    RMappingCtrl.getUnmappedRmList(setUnmappedRMList);
  }, []);

  const onSubmit = () => {
    const rm = new RMCreator(name, mobile, email, password);
    rm.createRM(setRmList);
  };

  function attemptToEdit(el) {
    setEditObject(el);
    setEditMode(true);
    setName(el.NAME);
    setEmail(el.EMAIL);
    setMobile(el.MOBILE);
    setRMID(el.RMID);
    setPassword(el.PASS);
    window.scroll(0, 0);
  }

  const onEdit = () => {
    const rm = new RMCreator(name, mobile, email, password);
    rm.editRM(
      { id: editObject._id, rmid: RMID ? RMID : editObject.RMID },
      setRmList,
      clearEditMode
    );
  };

  const clearEditMode = () => {
    setEditMode(false);
    setEditObject("");
    setEmail("");
    setName("");
    setMobile("");
    setRMID("");
    setPassword("");
  };

  const attemptToDelete = (result) => {
    if (result) {
      RMCreator.deleteRm(rmId, setRmList);
    }
  }

  const deleteHandler = (id) => {
    setRmId(id)
    setShow(true)
  }

  return (
    <>
      <AreYouSure
        callBack={attemptToDelete}
        show={show}
        setShow={setShow}
        message={"Are you sure to Delete ?"}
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
                          <FaChartLine size="23" />
                        </span>
                      </span>
                      RM CREATOR
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button
            className="btn btn-primary"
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
                <b>Name</b>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-control"
              />
            </div>

            <div className="col-12 col-md-4">
              <label htmlFor="applicant">
                <b>Mobile</b>
              </label>
              <input
                type="text"
                className="form-control"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
            </div>

            <div className="col-12 col-md-4">
              <label htmlFor="applicant">
                <b>Email</b>
              </label>
              <input
                type="text"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="col-12 col-md-4">
              <label htmlFor="applicant">
                <b>Password</b>
              </label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {editMode && (
              <div className="col-12 col-md-4">
                <label htmlFor="applicant">
                  <b>RMID</b>
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={RMID}
                  onChange={(e) => setRMID(e.target.value)}
                />
              </div>
            )}

            <div className="col-12 col-md-2 align-self-center mt-4">
              <button
                onClick={editMode ? onEdit : onSubmit}
                className="bg-gradient-primary  text-white p-2 custom-button padding-btn "
              >
                {editMode ? "Update" : "Submit"}
              </button>
            </div>
          </div>


          {rmList.length > 0 && (
            <div className="row mt-5 table-shadow bg-white p-2">
              <section className="upload-recm ">
                <table className="table" id="printedData">
                  <thead>
                    <tr>
                      <th>Sr. no</th>
                      <th>Name</th>
                      <th>Mobile</th>
                      <th>Email</th>
                      <th>RMID</th>
                      {/* <th>Password</th> */}
                      <th>Edit</th>
                      <th>Delete</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rmList.map((el, i) => (
                      <tr key={i}>
                        <td>{i + 1}</td>
                        <td>{el.NAME}</td>
                        <td>{el.MOBILE}</td>
                        <td>{el.EMAIL}</td>
                        <td>{el.RMID}</td>

                        {/* <td>{el.PASS}</td> */}
                        <td>
                          <FaEdit
                            onClick={() => attemptToEdit(el)}
                            size={20}
                            color="blue"
                            cursor="pointer"
                          />
                        </td>
                        <td>
                          <FaTrash
                            onClick={() => deleteHandler(el._id)}
                            size={20}
                            color="red"
                            cursor="pointer"
                          />
                        </td>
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
export default CreateRm;
