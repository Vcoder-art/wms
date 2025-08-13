import { useEffect, useState } from "react";
import { FaChartLine } from "react-icons/fa";
import { SideActionsCtrl } from "../data-management/side-actions";
import Select from "react-select";
import AreYouSure from "../components/are-you-sure";

const actions = [
  { label: "Remove Slash", value: "REMOVE_SLASH" }
];

const SideActions = () => {

  const [amcOptions, setSetAmcOptions] = useState([]);
  const [action, setAction] = useState("");
  const [selectedAmc, setSelectedAmc] = useState("")
  const [pattern, setPattern] = useState("");
  const [confirm, setConfirm] = useState(false);


  useEffect(() => {
    SideActionsCtrl.getAmc(setSetAmcOptions)
  }, []);



  const performAction = (result) => {
    if (result) {
      SideActionsCtrl.triggerAction(action.value,selectedAmc.label.split(" ")[0],selectedAmc.value,pattern)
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
                      Side Actions
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>


          <div className="row  mt-5 shadow-search">

            <div className="col-12 col-md-4">
              <label htmlFor="applicant">
                <b>Amc</b>
              </label>
              <Select
                options={amcOptions}
                value={selectedAmc}
                onChange={setSelectedAmc}
              />
            </div>

            <div className="col-12 col-md-4">
              <label htmlFor="applicant">
                <b>Actions</b>
              </label>
              <Select
                options={actions}
                value={action}
                onChange={setAction}
              />
            </div>

            <div className="col-12 col-md-4">
              <label htmlFor="applicant">
                <b>Pattern</b>
              </label>
              <input type="text" className="form-control" value={pattern} onChange={(e) => setPattern(e.target.value)} />
            </div>

            <div className="col-12 col-md-2 align-self-center mt-4">
              <button
                onClick={()=>setConfirm(true)}
                className="btn btn-primary btn-sm"
                disabled={!selectedAmc || !action || !pattern}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
export default SideActions;
