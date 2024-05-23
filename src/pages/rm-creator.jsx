import React, { useEffect, useState } from "react";
import { FaChartLine } from "react-icons/fa";
import { RMCreator } from "../rm-creator/rm-creator";
import { FaEdit } from "react-icons/fa";
import AreYouSure from "../components/are-you-sure";

const CreateRm = () => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [rmList, setRmList] = useState([]);
  const [show, setShow] = useState(false);
  const [editObject, setEditObject] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [RMID, setRMID] = useState("");

  useEffect(() => {
    RMCreator.getRmUsers(setRmList);
  }, []);

  const onSubmit = () => {
    const rm = new RMCreator(name, mobile, email);
    rm.createRM();
  };

  function attemptToEdit(el) {
    // if (result) {
    //   setEditMode(true);
    //   setName(editObject.RM);
    //   setEmail(editObject.MAILID);
    //   setMobile(editObject.MOBILE);
    //   setRMID(editObject.RMID);
    //   window.scroll(0,0)
    // }
    setEditObject(el);
    setEditMode(true);
    setName(el.RM);
    setEmail(el.MAILID);
    setMobile(el.MOBILE);
    setRMID(el.RMID);
    window.scroll(0, 0);
  }

  const openPopup = (el) => {
    setShow(true);
    setEditObject(el);
  };

  const onEdit = () => {
    const rm = new RMCreator(name, mobile, email);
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
  };

  return (
    <>
      <AreYouSure
        callBack={attemptToEdit}
        show={show}
        setShow={setShow}
        message={"Are you sure to Edit ?"}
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
                      <th>Name</th>
                      <th>Mobile</th>
                      <th>Email</th>
                      <th>RMID</th>
                      <th>Edit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rmList.map((el) => (
                      <tr>
                        <td>{el.RM}</td>
                        <td>{el.MOBILE}</td>
                        <td>{el.MAILID}</td>
                        <td>{el.RMID}</td>
                        <td>
                          <FaEdit
                            onClick={() => attemptToEdit(el)}
                            size={20}
                            color="blue"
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
