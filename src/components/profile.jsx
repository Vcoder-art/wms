
import Modal from "react-bootstrap/Modal";
import ProfileImage from "../assets/img/profile.jpg"

/*
{
    "folioname": "A K AGARWAL & CO",
    "pan": "AAGFA0937L",
    "add1": "CHARTERED ACCOUNTANT",
    "gpan": "",
    "userid": 569434,
    "active": true,
    "rm": "ANURAG AGARWAL"
}

*/

function ProfileDetails({ show, setShow, data }) {
  const handleClose = () => setShow(false);

  return (
    <>
      <Modal show={show} onHide={handleClose} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>{data && data.folioname.toUpperCase()}</Modal.Title>
        </Modal.Header>
        <Modal.Body>

          <div className="row">
            <div className="col-4 profile" >
              <div className="text-center mt-2">
                <img className="profile-image" alt="sorry no image" src={ProfileImage} />

              </div>

              <div className="mt-4">
                <span style={{ color: "grey" }} >Escalation Matrix :</span>
                <div className="profile-details mb-2">
                  <span className="d-block profile-heading">Broker - BFC Capital Pvt Ltd.</span>
                  <span className="d-block profile-values">operations@bfccapital.com</span>
                  <span className="d-block profile-values">9506475474</span>
                  <hr />
                  <span className="d-block profile-heading">RM - {data.rm}</span>
                  <span className="d-block profile-values">sparsh@bfccapital.com</span>
                  <span className="d-block profile-values">9506475474</span>
                </div>
              </div>
            </div>
  
            <div className="col-8 ">
              <div className="row profile-style">

                <div className="col-12">

                  <div className="row">
                    <div className="col-5">
                      <b>Pan</b>
                    </div>
                    <div className="col-2"> : </div>
                    <div className="col-5">{data.pan ? data.pan : "Not Available"} </div>
                  </div>

                  <div className="row">
                    <div className="col-5">
                      <b>Landline no </b>
                    </div>
                    <div className="col-2"> : </div>
                    <div className="col-5">{data.landlineNo ? data.landlineNo : "Not Available"} </div>
                  </div>

                  <div className="row">
                    <div className="col-5">
                      <b>Address </b>
                    </div>
                    <div className="col-2"> : </div>
                    <div className="col-5">{data.add1 ? data.add1 : "Not Available"} </div>
                  </div>

                  <div className="row">
                    <div className="col-5">
                      <b>Date of Birth  </b>
                    </div>
                    <div className="col-2"> : </div>
                    <div className="col-5">{data.dob ? data.dob : "Not Available"} </div>
                  </div>

                  <div className="row">
                    <div className="col-5">
                      <b>Anniversary Date  </b>
                    </div>
                    <div className="col-2"> : </div>
                    <div className="col-5">{data.anniversary ? data.anniversary : "Not Available"} </div>
                  </div>

                   <div className="row">
                    <div className="col-5">
                      <b>AUM </b>
                    </div>
                    <div className="col-2"> : </div>
                    <div className="col-5">{data.aum ? data.aum : "Not Available"}</div>
                  </div>

                  <div className="row">
                    <div className="col-5">
                      <b>Created Date:</b>
                    </div>
                    <div className="col-2"> : </div>
                    <div className="col-5">{data.createdDate ? data.createdDate : "Not Available"}</div>
                  </div>

                </div>

              </div>
              <div className="mt-5">
                <button className="btn btn-primary btn-sm" onClick={() => {
                  sessionStorage.setItem("folioUserId", data.userid);
                  window.open("/folio-list", "_blank")
                }} >
                  Folio List
                </button>

                <button className="btn btn-primary btn-sm"  >
                  Portfolio
                </button>

                <button className="btn btn-primary btn-sm"  >
                 Transaction
                </button>
              </div>
            </div>
          </div>


        </Modal.Body>
      
      </Modal>
    </>
  );
}

export default ProfileDetails;
