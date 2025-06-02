import React, { useEffect, useState } from "react";
import { FaClipboardCheck, FaUpload } from "react-icons/fa";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import { Fade } from "react-bootstrap";
import { Upload } from "../uploader/upload";
import { TransCams } from "../upload-folios/trans-cams";
import { TransKarvy } from "../upload-folios/trans-karvy";
import FileList from "../components/fileNames";
import toast from "react-hot-toast";
import { getTransMasterSavedFiles } from "../utils/utils";

const Upload_Master_Files_Trans = () => {
  const [inputMessage, setInputMessage] = useState("");
  const [savedFiles, setSavedFiles] = useState([]);

  useEffect(() => {
    filesSetter();
  }, []);

  const filesSetter = () => {
    setSavedFiles(getTransMasterSavedFiles());
  };

  const transCamsCallback = (json, filename) => {
    const cams = new TransCams(json, filename);
    cams.isKeysExist();
    if (cams.valid) {
      cams.uploadDumpAll(filesSetter);
    } else {
      if (cams.missingFields.length < cams.fieldsList.length)
        return toast.error(`Missing fields ${cams.missingFields.join("-")}`);
      toast.error(TransCams.invalidMessage);
    }
  };

  const transkarvyCallback = (json, filename) => {
    const karvy = new TransKarvy(json, filename);
    karvy.isKeysExist();
    if (karvy.valid) {
      karvy.uploadDumpAll(filesSetter);
    } else {
      if (karvy.missingFields.length < karvy.fieldsList.length)
        return toast.error(`Missing fields ${karvy.missingFields.join("-")}`);
      toast.error(TransKarvy.invalidMessage);
    }
  };

  const transCamsUploader = (e) => {
    clearFileInput(e);
    const upload = new Upload(e.target.files[0], transCamsCallback);
    upload.read();
  };

  const transKarvyUploader = (e) => {
    clearFileInput(e);
    const upload = new Upload(e.target.files[0], transkarvyCallback);
    upload.read();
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
                      Upload Transaction Files
                    </h3>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ textAlign: "center" }}>{inputMessage}</div>
            <div className="row justify-content-center mt-5">
              <div className="col-10 col-md-4">
                <Tabs
                  defaultActiveKey="transcams"
                  id="uncontrolled-tab-example"
                  className="mb-3"
                  fill
                  transition={Fade}
                >
                  <Tab eventKey="transcams" title="TRANS CAMS">
                    <div className="upload-section  py-3 d-flex">
                      <FaUpload className="fs-2 me-3 align-self-center" />
                      <input
                        type="file"
                        name="file"
                        // id=""
                        onChange={transCamsUploader}
                        className="input-style"
                      />
                    </div>
                  </Tab>
                  <Tab eventKey="transkarvy" title="TRANS KARVY">
                    <div className="upload-section py-3 d-flex">
                      <FaUpload className="fs-2 me-3 align-self-center" />
                      <input
                        type="file"
                        name=""
                        id=""
                        onChange={transKarvyUploader}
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

export default Upload_Master_Files_Trans;
