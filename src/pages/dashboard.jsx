import { React, useEffect, useState } from "react";
import { FaHome } from "react-icons/fa";
import logo from "../assets/img/logo.png";
import {RMappingCtrl} from "../rm-mapping"

const Dashboard = () => {

  // useEffect(()=>{
  //  RMappingCtrl.getRmUsers(()=>{})
  // },[])

  return (
    <>
      <main id="main">
        
        <div className="content-wrapper">
          <div className="">
            <div className="container-fluid">
              <div className="row">
                <div className="col-lg-12">
                  <div className="page-header ms-2">
                    <h3 className="page-title">
                      <span className="page-title-icon bg-gradient-primary text-white me-2">
                        <span>
                          <FaHome size="20" />
                        </span>
                      </span>
                      Dashboard
                      <div className="row mt-2 justify-content-center">
                        <div className="col-5">
                          <img src={logo} className="img-fluid pt-5 mt-5" />
                        </div>
                      </div>
                    </h3>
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
export default Dashboard;
