import React, { useEffect, useState } from "react";
import { FaClipboardCheck, FaUpload } from "react-icons/fa";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import { Fade } from "react-bootstrap";
import { Upload } from "../uploader/upload";
import { Cams } from "../upload-folios/cams";
import { Karvy } from "../upload-folios/karvy";
import { toast } from "react-hot-toast";
import { getMasterSavedFiles } from "../utils/utils";
import FileList from "../components/fileNames";

const Upload_Master_Files = () => {
  const [inputMessage, setInputMessage] = useState("");
  const [savedFiles, setSavedFiles] = useState([]);

  useEffect(() => {
    filesSetter();
  }, []);

  const filesSetter = () => {
    setSavedFiles(getMasterSavedFiles());
  };

  const camsCallback = (json, filename) => {
    const cams = new Cams(json, filename);
    cams.isKeysExist();
    if (cams.valid) {
      cams.uploadDumpAll(filesSetter);
    } else {
      if (cams.missingFields.length < cams.fieldsList.length)
        return toast.error(`Missing fields ${cams.missingFields.join("-")}`);
      toast.error(Cams.invalidMessage);
    }
  };

  const karvyCallback = (json, fileName) => {
    const karvy = new Karvy(json, fileName);
    karvy.isKeysExist();
    if (karvy.valid) {
      karvy.uploadDumpAll(filesSetter);
    } else {
      if (karvy.missingFields.length < karvy.fieldsList.length)
        return toast.error(`Missing fields ${karvy.missingFields.join("-")}`);
      toast.error(Karvy.invalidMessage);
    }
  };

  const camsUploader = (e) => {
    clearFileInput(e);
    const upload = new Upload(e.target.files[0], camsCallback);
    upload.read({pattern:"YYYY-MM-DD"});
  };

  const karvyUploader = (e) => {
    clearFileInput(e);
    const upload = new Upload(e.target.files[0], karvyCallback);
    upload.read({pattern:"YYYY-MM-DD"});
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
                      Upload Master Files
                    </h3>
                  </div>
                </div>
              </div>
            </div>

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

              <div className="col-2 col-md-6" style={{ marginLeft: "10%" }}>
                <FileList files={savedFiles} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
export default Upload_Master_Files;
