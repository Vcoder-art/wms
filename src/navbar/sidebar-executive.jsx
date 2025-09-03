import React from "react";
import { FaHome, FaUser } from "react-icons/fa";
import { NavLink } from "react-router-dom";


const ExecutiveSidebar = () => {
  return (
    <>
      <aside id="sidebar" className="sidebar">
        <ul className="sidebar-nav" id="sidebar-nav">
          <li className="nav-item">
            <NavLink
              to="/"
              activeclassname="nav-link"
              className="d-flex nav-link-c"
            >
              <span className="menu-icon">
                <FaHome />
              </span>
              <span className="menu-title">Dashboard</span>
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink to="/user" className="d-flex nav-link-c">
              <span className="menu-icon">
                <FaUser />
              </span>
              <span className="menu-title">Prodigy-Pro User</span>
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink to="/prodigy-pro-new-user" className="d-flex nav-link-c">
              <span className="menu-icon">
                <FaUser />
              </span>
              <span className="menu-title">Prodigy-Pro-New User</span>
            </NavLink>
          </li>

        </ul>
      </aside>
    </>
  );
};

export default ExecutiveSidebar;
