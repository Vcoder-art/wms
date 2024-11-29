import React, { useEffect, useState } from "react";
import { FaBars, FaSearch } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import Dropdown from "react-bootstrap/Dropdown";
import Profile_Dropdown from "../components/profile-dropdown";
import Notifications from "../components/notifications";
import logo from "../assets/img/logo/logo-bfc.png";
// import { options } from "./header/header";
import { AuthSetter } from "../auth"
import { Auth } from "../auth";
// import Select from "react-select"
// import { Routing } from "../utils/routing"
import {VoiceAssistent} from ".././voice-assistent/speech-recognition"


const Header = () => {
  const location = useLocation();
  const [toggle, setToggle] = React.useState(false);
  const [routeSearch, setRouteSearch] = useState(location.pathname);
  const [startSpeech,setStartSpeech] = useState(null)

  useEffect(()=>{
    const voiceAssistent = new VoiceAssistent()
    voiceAssistent.startRec()
    setStartSpeech(voiceAssistent)
  },[])

  // useEffect(() => {
  //   setRouteSearch(options.find((el) => el.value == location.pathname));
  // }, [location]);

  React.useEffect(() => {
    if (toggle) {
      document.body.classList.add("toggle-sidebar");
    } else {
      document.body.classList.remove("toggle-sidebar");
    }
  }, [toggle]);

  return (
    <>
      <header
        id="header"
        className="header fixed-top d-flex align-items-center"
      > 
      
        <div className="d-flex align-items-center justify-content-between">
          <Link
            to="/"
            className="logo d-flex align-items-center text-decoration-none"
          >
            <div className="logo-pt">
              <img src={logo} alt="" className="img-fluid" />
            </div>
            <span className="d-none d-lg-block">WMS</span>
          </Link>
          <FaBars
            className="toggle-sidebar-btn fs-2"
            onClick={() => setToggle(!toggle)}
          />
          
          <div style={{marginLeft:"10%",width:"400px"}}>
          {/* <Select
          
            options={options}
            value={routeSearch}
            onChange={(e) => {
              setRouteSearch(e);
              Routing.navigate(e.value);
            }}
          /> */}
          <button onClick={startSpeech?.start}>BFC Assistant</button>
          </div>

        </div>

        <div className="ms-auto">
          {/* <form className="search-form d-flex align-items-center" method="POST" action="#">
            <input type="text" name="query" placeholder="Search" title="Enter search keyword" />
            <button type="submit" title="Search"> <FaSearch /></button>

          </form> */}

          <span>
            <b>Name </b> : {Auth.user ? Auth.user.name : ""}
          </span>
          <span className="ms-4">
            <b> UserId </b>: {Auth.user ? Auth.user.rmid : ""}
          </span>
          <button
            className="btn btn-danger"
            onClick={() => AuthSetter.logout()}
          >
            logout
          </button>
        </div>

        <nav className="header-nav mr-auto">
          <ul className="d-flex align-items-center justify-content-end">
            {/* <li className="nav-item d-block d-lg-none">
              <Link className="nav-link nav-icon search-bar-toggle " to="#">
                <i className="bi bi-search"></i>
              </Link>
            </li> */}
            <li className="nav-item dropdown">
              <Dropdown>
                {/* <Dropdown.Toggle className="nav-link nav-icon bg-white border-0" id="dropdown-basic1">
           <FaBell className="2x" />
                <span className="badge bg-primary badge-number text-white">4</span>
        </Dropdown.Toggle> */}

                {/* ======Notifications ======= */}
                <Notifications />

                {/* ======Notifications end======= */}
              </Dropdown>
            </li>
            <li className="nav-item dropdown pe-3">
              <Dropdown>
                {/* <Dropdown.Toggle className="nav-link nav-profile d-flex align-items-center pe-0" id="dropdown-basic">
           <img src={profileimg} alt="Profile" className="rounded-circle" />
                <span className="d-none d-md-block  ps-2">Shivam</span>
        </Dropdown.Toggle> */}
                {/* ======Profile Dropdown ======= */}
                <Profile_Dropdown />

                {/* ======Profile Dropdown end======= */}
              </Dropdown>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
};

export default Header;
