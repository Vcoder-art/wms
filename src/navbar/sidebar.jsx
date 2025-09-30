import React from "react";
import {
  FaChevronUp,
  FaChevronDown,
  FaHome,
  FaUpload,
  FaUser,
  FaFileUpload,
} from "react-icons/fa";
import { NavLink, Link } from "react-router-dom";
import {
  FaClipboardCheck,
  FaRandom,
  FaChartLine,
  FaDatabase,
} from "react-icons/fa";
import { TbReportAnalytics } from "react-icons/tb";
import { BiTransfer, BiDetail } from "react-icons/bi";
import { MdSip, MdSavings } from "react-icons/md";
import { BsBank } from "react-icons/bs";
import { RiMapPinUserFill } from "react-icons/ri";

const Sidebar = () => {
  const [toggle, setToggle] = React.useState(false);
  const [toggle1, setToggle1] = React.useState(false);
  const [toggle2, setToggle2] = React.useState(false);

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

          <li className="nav-item drop">
            <span
              className="nav-link collapsed navc"
              onClick={() => {
                setToggle(!toggle);
              }}
            >
              <span className="menu-icon">
                <FaUpload />
              </span>
              <span className="ps-3 main-sidenav">Upload</span>
              <FaChevronDown
                className={toggle ? "ms-8  dshow d-none" : "ms-8  dshow "}
              />
              <FaChevronUp
                className={
                  toggle
                    ? "ms-8  ddshow collapseshow "
                    : "ms-8  ddshow collapseshow d-none"
                }
              />
            </span>
            <ul
              id="components-nav"
              className={
                toggle ? `nav-content collapse show` : `nav-content collapse`
              }
              data-bs-parent="#sidebar-nav"
              style={{ marginLeft: "8%" }}
            >
              <li>
                <NavLink to="/upload-master-files" className="nav-link ">
                  <span className="menu-icon">
                    <FaClipboardCheck className="nav-icon" />
                  </span>
                  <span className="ps-2">Upload Master Files</span>
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/upload-master-files-trans"
                  classname="nav-link "
                >
                  <span className="menu-icon">
                    <FaRandom className="nav-icon" />
                  </span>
                  <span className="ps-2">Upload Transaction Files</span>
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink to="/upload-sip-exp" className="d-flex nav-link-c">
                  <span className="menu-icon">
                    <TbReportAnalytics />
                  </span>
                  <span className="menu-title">Upload SIP Expiry</span>
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink to="/upload-nav" className="d-flex nav-link-c">
                  <span className="menu-icon">
                    <FaFileUpload />
                  </span>
                  <span className="menu-title">Upload NAV</span>
                </NavLink>
              </li>
            </ul>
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

          {/* <li className="nav-item">
            <NavLink to="/folio-details" className="d-flex nav-link-c">
              <span className="menu-icon">
                <BiDetail />
              </span>
              <span className="menu-title">Folio Details</span>
            </NavLink>
          </li> */}
          <li className="nav-item">
            <NavLink to="/portfolio" className="d-flex nav-link-c">
              <span className="menu-icon">
                <FaChartLine />
              </span>
              <span className="menu-title">Portfolio</span>
            </NavLink>
          </li>



          <li className="nav-item drop">
            <span
              className="nav-link collapsed navc"
              onClick={() => {
                setToggle2(!toggle2);
              }}
            >
              <span className="menu-icon">
                <FaDatabase />
              </span>
              <span className="ps-3 main-sidenav">Data Management</span>
              <FaChevronDown
                className={toggle2 ? "ms-8  dshow d-none" : "ms-8  dshow "}
              />
              <FaChevronUp
                className={
                  toggle2
                    ? "ms-8  ddshow collapseshow "
                    : "ms-8  ddshow collapseshow d-none"
                }
              />
            </span>
            <ul
              id="components-nav2"
              className={
                toggle2 ? `nav-content collapse show` : `nav-content collapse`
              }
              style={{ marginLeft: "8%" }}
              data-bs-parent="#sidebar-nav"
            >

              <li>
                <NavLink to="/data-management" className="nav-link ">
                  <span className="menu-icon">
                    <FaClipboardCheck className="nav-icon" />
                  </span>
                  <span className="ps-2">Data Management</span>
                </NavLink>
              </li>

              <li>
                <NavLink to="/side-actions" className="nav-link ">
                  <span className="menu-icon">
                    <FaClipboardCheck className="nav-icon" />
                  </span>
                  <span className="ps-2">Side Actions</span>
                </NavLink>
              </li>


            </ul>
          </li>


{/* 
          <li className="nav-item">
            <NavLink to="/clientmapping" className="d-flex nav-link-c">
              <span className="menu-icon">
                <RiMapPinUserFill />
              </span>
              <span className="menu-title">Client Mapping</span>
            </NavLink>
          </li> */}

          <li className="nav-item drop">
            <span
              className="nav-link collapsed navc"
              onClick={() => {
                setToggle1(!toggle1);
              }}
            >
              <span className="menu-icon">
                <FaUser />
              </span>
              <span className="ps-3 main-sidenav">AUM Reconciliation </span>
              <FaChevronDown
                className={
                  toggle1 ? "ms-2rem  dshow d-none" : "ms-2rem  dshow "
                }
              />
              <FaChevronUp
                className={
                  toggle1
                    ? "ms-2rem  ddshow collapseshow "
                    : "ms-2rem  ddshow collapseshow d-none"
                }
              />
            </span>
            <ul
              id="components-nav"
              className={
                toggle1 ? `nav-content collapse show` : `nav-content collapse`
              }
              data-bs-parent="#sidebar-nav"
            >
              <li className="ps-3">
                <NavLink to="/aum-upload-files" className="nav-link ">
                  <span className="menu-icon">
                    <FaUpload className="nav-icon" />
                  </span>
                  <span className="ps-2"> AUM Uploading</span>
                </NavLink>
              </li>
              <li className="ps-3">
                <NavLink to="/aum-listing" activeClassName="nav-link ">
                  <span className="menu-icon">
                    <BiDetail className="nav-icon" />
                  </span>
                  <span className="ps-2">AUM Listing</span>
                </NavLink>
              </li>
              <li className="ps-3">
                <NavLink
                  to="/reconciliation-listing"
                  activeClassName="nav-link "
                >
                  <span className="menu-icon">
                    <BiDetail size={25} />{" "}
                  </span>
                  <span className="ps-2">Reconciliation Listing</span>
                </NavLink>
              </li>
            </ul>
          </li>

          {/* <li className="nav-item">
            <NavLink to="/user" className="d-flex nav-link-c">
              <span className="menu-icon">
                <FaUser />
              </span>
              <span className="menu-title">Prodigy-Pro User</span>
            </NavLink>
          </li> */}

          <li className="nav-item">
            <NavLink to="/prodigy-pro-new-user" className="d-flex nav-link-c">
              <span className="menu-icon">
                <FaUser />
              </span>
              <span className="menu-title">Prodigy-Pro-New User</span>
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink to="/client-list" className="d-flex nav-link-c">
              <span className="menu-icon">
                <FaUser />
              </span>
              <span className="menu-title">Client List</span>
            </NavLink>
          </li>


          <li className="nav-item">
            <NavLink to="/email-templates" className="d-flex nav-link-c">
              <span className="menu-icon">
                <FaUser />
              </span>
              <span className="menu-title">Email Scheduler</span>
            </NavLink>
          </li>

          {/* <li className="nav-item">
            <NavLink to="/rm-mapping" className="d-flex nav-link-c">
              <span className="menu-icon">
                <FaUser />
              </span>
              <span className="menu-title">RM Mapping</span>
            </NavLink>
          </li> */}

          <li className="nav-item">
            <NavLink to="/create-rm" className="d-flex nav-link-c">
              <span className="menu-icon">
                <FaUser />
              </span>
              <span className="menu-title">Create RM</span>
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/rm-wise-report" className="d-flex nav-link-c">
              <span className="menu-icon">
                <TbReportAnalytics />
              </span>
              <span className="menu-title">RM Wise Report</span>
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink to="/notification" className="d-flex nav-link-c">
              <span className="menu-icon">
                <TbReportAnalytics />
              </span>
              <span className="menu-title">Notification</span>
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink to="/sip-mining" className="d-flex nav-link-c">
              <span className="menu-icon">
                <TbReportAnalytics />
              </span>
              <span className="menu-title">Sip Mining</span>
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink to="/folio-lookup" className="d-flex nav-link-c">
              <span className="menu-icon">
                <TbReportAnalytics />
              </span>
              <span className="menu-title">Folio Lookup</span>
            </NavLink>
          </li>
        </ul>
      </aside>
    </>
  );
};

export default Sidebar;
