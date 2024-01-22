import React from "react";
import { FaClipboardCheck,FaUpload } from "react-icons/fa";
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { Fade } from "react-bootstrap";
const Upload_Master_Files=()=>
{
    return(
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
                        <span><FaClipboardCheck /></span>
                      </span>
                      Upload Master Files  
                    </h3>
                  </div>
                </div>
              </div>
              </div>


              <div className="row justify-content-center mt-5">

<div className="col-12 col-md-4">

<Tabs defaultActiveKey="cams" id="uncontrolled-tab-example"  className="mb-3"   fill transition={Fade}    >
      <Tab eventKey="cams" title="CAMS">
      <div className="upload-section  py-3">

<FaUpload className="fs-2 me-3"/>
        <input type="file" name="" id="" className="input-style"/>
      </div>
      </Tab>
      <Tab eventKey="karvy" title="KARVY">
      <div className="upload-section py-3">
      <FaUpload className="fs-2 me-3"/>
        <input type="file" name="" id="" className="input-style" />
      </div>
      </Tab>
     
    </Tabs>



</div>



              </div>








            
          </div>

        </div>
      </main>
        
        
        
        </>
    )
}

export default Upload_Master_Files