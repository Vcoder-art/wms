import React from "react";
import { FaHome } from "react-icons/fa";
import { NavLink, Link } from "react-router-dom";
import { FaChartLine } from "react-icons/fa";
import { BiTransfer, BiDetail } from "react-icons/bi";
import { MdSip, MdSavings } from "react-icons/md";
import { BsBank } from "react-icons/bs";

const RMSidebar = () => {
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
            <NavLink to="/sipstpswp" className="d-flex nav-link-c">
              <span className="menu-icon">
                <MdSip />
              </span>
              <span className="menu-title">SIP / STP / SWP</span>
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/transaction" className="d-flex nav-link-c">
              <span className="menu-icon">
                <BiTransfer />
              </span>
              <span className="menu-title">Transaction</span>
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/tax-saving-investments" className="d-flex nav-link-c">
              <span className="menu-icon">
                <MdSavings />
              </span>
              <span className="menu-title">Tax Saving Investments</span>
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/dividend" className="d-flex nav-link-c">
              <span className="menu-icon">
                <BsBank />
              </span>
              <span className="menu-title">Dividend</span>
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/folio-details" className="d-flex nav-link-c">
              <span className="menu-icon">
                <BiDetail />
              </span>
              <span className="menu-title">Folio Details</span>
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/portfolio" className="d-flex nav-link-c">
              <span className="menu-icon">
                <FaChartLine />
              </span>
              <span className="menu-title">Portfolio</span>
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/rm-client-list" className="d-flex nav-link-c">
              <span className="menu-icon">
                <FaChartLine />
              </span>
              <span className="menu-title">Client list</span>
            </NavLink>
          </li>
        </ul>
      </aside>
    </>
  );
};

export default RMSidebar;
