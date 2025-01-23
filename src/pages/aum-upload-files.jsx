import React, { useState, useEffect } from "react";
import { FaClipboardCheck, FaUpload } from "react-icons/fa";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import { Fade } from "react-bootstrap";
import {
  Cams,
  Karvy,
  UploadAUMCAMS,
  UploadAUMKARVY,
} from "../aum-upload-folios";
import { toast } from "react-hot-toast";
import { Http } from "../http";
import AreYouSure from "../components/are-you-sure";
import { getAUMSavedFiles } from "../utils/utils";
import FileList from "../components/fileNames";

const AUM_Master_Files = () => {
  const [inputMessage, setInputMessage] = useState("");
  const [popup, setPopup] = useState(false);
  const [camsDeletePopup, setCamsDeletePopup] = useState(false);
  const [karvyDeletePopup, setKarvyDeletePopup] = useState(false);

  const [savedFiles, setSavedFiles] = useState([]);

  useEffect(() => {
    filesSetter();
  }, []);

  const filesSetter = () => {
    setSavedFiles(getAUMSavedFiles());
  };

  const camsCallback = (json, fileName) => {
    const cams = new Cams(json, fileName);
    cams.uploadDumpAll(filesSetter);
  };

  const karvyCallback = (json, fileName) => {
    const karvy = new Karvy(json, fileName);
    karvy.uploadDumpAll(filesSetter);
  };

  const camsUploader = (e) => {
    if (e.target.files.length > 0) {
      clearFileInput(e);
      if (!Cams.isSubStringExist(e.target.files[0].name)) {
        toast.error(Cams.invalidMessage);
        return;
      }

      Http.loader(true);
      const upload = new UploadAUMCAMS(e.target.files[0], camsCallback);
      upload.read();
    }
  };

  const karvyUploader = (e) => {
    if (e.target.files.length > 0) {
      clearFileInput(e);
      if (!Karvy.isSubStringExist(e.target.files[0].name)) {
        toast.error(Karvy.invalidMessage);
        return;
      }
      Http.loader(true);
      const upload = new UploadAUMKARVY(e.target.files[0], karvyCallback);
      upload.read();
    }
  };

  const clearFileInput = (e) => {
    setInputMessage("Input clear After 10 sec!");
    setTimeout(() => {
      e.target.value = null;
      setInputMessage("");
    }, 10000);
  };

  const deleteCallBack = (result) => {
    if (result) {
      Cams.deleteAum();
    }
  };

  const camsDeleteCallBack = (result) => {
    if (result) {
      Cams.deleteCamsAum();
    }
  };

  const karvyDeleteCallBack = (result) => {
    if (result) {
      Karvy.deleteKarvyAum();
    }
  };

  return (
    <>
      <AreYouSure
        setShow={setPopup}
        show={popup}
        callBack={deleteCallBack}
        message={"Are you sure want to delete old AUM files ?"}
      />
      <AreYouSure
        setShow={setCamsDeletePopup}
        show={camsDeletePopup}
        callBack={camsDeleteCallBack}
        message={"Are you sure want to delete old Cams files ?"}
      />
      <AreYouSure
        setShow={setKarvyDeletePopup}
        show={karvyDeletePopup}
        callBack={karvyDeleteCallBack}
        message={"Are you sure want to delete old Karvy files ?"}
      />
      <main id="main">
        <div className="content-wrapper">
          <div className="container-fluid">
            <div className="page-nav">
              <div className="row">
                <div className="col-lg-12">
                  <div className="page-header ms-2">
                    <h3 className="page-title">
                      <span className="page-title-icon bg-gradient-primary text-white me-2">
                        <span>
                          <FaClipboardCheck size="20" />
                        </span>
                      </span>
                      AUM Upload Master Files
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            <button
              className="btn-warning mt-2"
              onClick={() => setPopup(true)}
              style={{ marginLeft: "10px", borderRadius: "10px" }}
            >
              Delete AUM Files
            </button>

            <button
              className="btn-warning mt-2"
              style={{ marginLeft: "10px", borderRadius: "10px" }}
              onClick={() => setCamsDeletePopup(true)}
            >
              Delete Cams Files
            </button>

            <button
              className="btn-warning mt-2 "
              style={{ marginLeft: "10px", borderRadius: "10px" }}
              onClick={() => setKarvyDeletePopup(true)}
            >
              Delete Karvy Files
            </button>

            <div className="row justify-content-center mt-5">
              <div className="col-10 col-md-4">
                <div style={{ textAlign: "center" }}>{inputMessage}</div>

                <Tabs
                  defaultActiveKey="cams"
                  id="uncontrolled-tab-example"
                  className="mb-3"
                  fill
                  transition={Fade}
                >
                  <Tab eventKey="cams" title="CAMS">
                    <div className="upload-section  py-3 d-flex">
                      <FaUpload className="fs-2 me-3 align-self-center" />
                      <input
                        type="file"
                        name="file"
                        // id=""
                        accept=".xlsx,.xls"
                        onChange={camsUploader}
                        className="input-style"
                      />
                    </div>
                  </Tab>
                  <Tab eventKey="karvy" title="KARVY">
                    <div className="upload-section py-3 d-flex">
                      <FaUpload className="fs-2 me-3 align-self-center" />
                      <input
                        type="file"
                        accept=".xlsx,.xls"
                        name=""
                        id=""
                        onChange={karvyUploader}
                        className="input-style"
                      />
                    </div>
                  </Tab>
                </Tabs>
              </div>

              <div className="col-2 col-md-4" style={{ marginLeft: "10%" }}>
                <FileList files={savedFiles} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
export default AUM_Master_Files;
