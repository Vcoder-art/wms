import Modal from "react-bootstrap/Modal";
import ProfileImage from "../assets/img/profile.jpg";
import { ClientListCtrl } from "../client-list/client-list";
import { useEffect, useState } from "react";

function ProfileDetails({ show, setShow, data }) {

  const handleClose = () => setShow(false);
  const [userDetails, setUserDetails] = useState(null);

  useEffect(() => {
    if (data) {
      ClientListCtrl.getClientDetailsByName(data.userid, setUserDetails);
    }
  }, [data]);

  const openInNewTab = (url) => {
    sessionStorage.setItem("folioUserId", userDetails.userid);
    window.open(url, "_blank");
  };

  const getUserIds = () => {
    let userIds = [];

    if (data.userid) {
      userIds.push(data.userid);

      if (data.familymember?.length > 0) {
        data.familymember.forEach(el => userIds.push(el.userid))
      }
    }
    return userIds;
  }

  const getPortfolio = (url) => {
    sessionStorage.setItem("portfolioIds", JSON.stringify(getUserIds()));
    window.open(url, "_blank");
  }

  const openPdfSummary = (url) => {
    const pdfSummaryData = {
      userids: getUserIds(),
      user: userDetails
    }
    sessionStorage.setItem("pdfSummaryData", JSON.stringify(pdfSummaryData));
    window.open(url, "_blank");
  }

  const renderLoader = () => (
    <div className="row">
      <div className="col-4 text-center">
        <div className="placeholder rounded-circle" style={{ width: 100, height: 100 }}></div>
        <div className="mt-4">
          <div className="placeholder-glow mb-2">
            <span className="placeholder col-8 d-block mb-2"></span>
            <span className="placeholder col-6 d-block mb-2"></span>
            <span className="placeholder col-4 d-block"></span>
          </div>
        </div>
      </div>
      <div className="col-8">
        {[...Array(6)].map((_, idx) => (
          <div className="row mb-3 placeholder-glow" key={idx}>
            <div className="col-4">
              <span className="placeholder col-8"></span>
            </div>
            <div className="col-1">:</div>
            <div className="col-7">
              <span className="placeholder col-10"></span>
            </div>
          </div>
        ))}
        <div className="mt-4 d-flex gap-2">
          <span className="placeholder btn btn-primary disabled col-3"></span>
          <span className="placeholder btn btn-primary disabled col-3"></span>
          <span className="placeholder btn btn-primary disabled col-3"></span>
        </div>
      </div>
    </div>
  );


  const renderProfileDetails = () => (
    <div className="row">
      <div className="col-4 profile">
        <div className="text-center mt-2">
          <img className="profile-image rounded-circle" alt="No image" src={ProfileImage} width={100} height={100} />
        </div>

        <div className="mt-4">
          <span style={{ color: "grey" }}>Escalation Matrix :</span>
          <div className="profile-details mb-2">
            <span className="d-block profile-heading">Broker - BFC Capital Pvt Ltd.</span>
            <span className="d-block profile-values">operations@bfccapital.com</span>
            <span className="d-block profile-values">9506031502</span>
            <hr />
            <span className="d-block profile-heading">RM - {userDetails.rm}</span>
            <span className="d-block profile-values">{userDetails.rm_email}</span>
            <span className="d-block profile-values">{userDetails.rm_mobile}</span>
          </div>
        </div>
      </div>

      <div className="col-8">
        <div className="row profile-style">
          <div className="col-12">
            {[
              ["Pan", userDetails.pan],
              ["Landline No", userDetails.landline],
              ["Address", <div>
                {userDetails.add1}<br />
                {userDetails.add2}<br />
                {userDetails.add3}
              </div>],
              ["Date of Birth", userDetails.dob],
              ["Anniversary Date", userDetails.anniversary],
              ["AUM", userDetails.aum.toString()],
              ["Created Date", new Date(userDetails.createdate).toLocaleDateString("en-GB")],
            ].map(([label, value], idx) => (
              <div className="row mb-2" key={idx}>
                <div className="col-5">
                  <b>{label}</b>
                </div>
                <div className="col-2">:</div>
                <div className="col-5">{value || "Not Available"}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 row">
          <button className="btn btn-primary btn-sm col-md-3" onClick={() => openInNewTab("/folio-list")}>
            Folio List
          </button>
          <button className="btn btn-primary btn-sm col-md-3" onClick={() => getPortfolio("/portfolio-report")}>
            Portfolio
          </button>
          <button className="btn btn-primary btn-sm col-md-3" onClick={() => openInNewTab("/transaction")}>
            Transaction
          </button>
          <button className="btn btn-primary btn-sm col-md-4" onClick={() => openPdfSummary("/portfolio-summary-pdf")}>
            Generate Report
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          {userDetails ? userDetails.folioname?.toUpperCase() : "Loading..."}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>{userDetails ? renderProfileDetails() : renderLoader()}</Modal.Body>
    </Modal>
  );
}

export default ProfileDetails;
