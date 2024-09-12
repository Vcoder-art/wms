import React, { useState } from "react";
import { FaClipboardCheck, FaUpload } from "react-icons/fa";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import { Fade } from "react-bootstrap";
import { Upload } from "../uploader/upload";
import { Cams, Karvy } from "../upload-sip-exp";
import { toast } from "react-hot-toast";
import { Http } from "../http";

const UploadSIPExp = () => {
  const [inputMessage, setInputMessage] = useState("");

  const camsCallback = (json, fileName) => {
    const cams = new Cams(json, fileName);
    cams.uploadDumpAll();
  };

  const karvyCallback = (json, fileName) => {
    const karvy = new Karvy(json, fileName);
    karvy.uploadDumpAll();
  };

  const camsUploader = (e) => {
    if (e.target.files.length > 0) {
      clearFileInput(e);
      if (!Cams.isSubStringExist(e.target.files[0].name)) {
        toast.error(Cams.invalidMessage);
        return;
      }

      Http.loader(true);
      const upload = new Upload(e.target.files[0], camsCallback);
      upload.read({pattern:"dd/mm/yyyy"});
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
      const upload = new Upload(e.target.files[0], karvyCallback);
      upload.read({pattern:"dd/mm/yyyy"});
    }
  };

  const clearFileInput = (e) => {
    setInputMessage("Input clear After 10 sec!");
    setTimeout(() => {
      e.target.value = null;
      setInputMessage("");
    }, 10000);
  };

  return (
    <>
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
                      Upload SIP Expiry
                    </h3>
                  </div>
                </div>
              </div>
            </div>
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
export default UploadSIPExp;
