import React, { useState } from "react";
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
import { isAlreadyRegister } from "../utils/utils";
import { Http } from "../http";
import AreYouSure from "../components/are-you-sure";

const AUM_Master_Files = () => {
  const [inputMessage, setInputMessage] = useState("");
  const [popup, setPopup] = useState(false);

  const camsCallback = (json, fileName) => {
    const cams = new Cams(json, fileName);
    cams.uploadDumpAll();
  };

  const karvyCallback = (json, fileName) => {
    const karvy = new Karvy(json, fileName);
    karvy.uploadDumpAll(fileName);
  };

  const camsUploader = (e) => {
    if (e.target.files.length > 0) {
      clearFileInput(e);
      if (!Cams.isSubStringExist(e.target.files[0].name)) {
        toast.error(Cams.invalidMessage);
        return;
      }

      if (!isAlreadyRegister(e.target.files[0].name)) {
        Http.loader(true);
        const upload = new UploadAUMCAMS(e.target.files[0], camsCallback);
        upload.read();
      } else {
        toast.error("This File Already Uploaded!");
      }
    }
  };

  const karvyUploader = (e) => {
    if (e.target.files.length > 0) {
      clearFileInput(e);
      if (!Karvy.isSubStringExist(e.target.files[0].name)) {
        toast.error(Karvy.invalidMessage);
        return;
      }

      if (!isAlreadyRegister(e.target.files[0].name)) {
        Http.loader(true);
        const upload = new UploadAUMKARVY(e.target.files[0], karvyCallback);
        upload.read();
      } else {
        toast.error("This File Already Uploaded!");
      }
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

  return (
    <>
      <AreYouSure
        setShow={setPopup}
        show={popup}
        callBack={deleteCallBack}
        message={"Are you sure want to delete old AUM files ?"}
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
              className="btn btn-success mt-2"
              onClick={() => setPopup(true)}
            >
              Delete AUM Files
            </button>

            <div className="row justify-content-center mt-5">
              <div className="col-12 col-md-4">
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
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
export default AUM_Master_Files;
