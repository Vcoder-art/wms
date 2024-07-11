import React from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

function DetailsPopup({ show, setShow, data }) {
  const handleClose = () => setShow(false);

  return (
    <>
      <Modal show={show} onHide={handleClose} size="xl" centered>
        <Modal.Header closeButton>
          <Modal.Title>Folio Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-2">
              <b>Folio No : </b>
            </div>
            <div className="col-4">{data.FOLIO} </div>
            <div className="col-2">
              <b>Scheme :</b>
            </div>
            <div className="col-4">{data.SCHEME}</div>
          </div>

          <div className="row">
            <div className="col-2">
              <b>Investor Name :</b>
            </div>
            <div className="col-4">{data.NAME}</div>

            <div className="col-2">
              <b>Date of Birth :</b>
            </div>
            <div className="col-4">{data.DOB}</div>
          </div>

          <div className="row">
            <div className="col-2">
              <b>Pan :</b>
            </div>
            <div className="col-4">{data.PAN}</div>

            <div className="col-2">
              <b> Address 1 :</b>
            </div>
            <div className="col-4">{data.ADD1}</div>
          </div>

          <div className="row">
            <div className="col-2">
              <b>Tax Status :</b>
            </div>
            <div className="col-4">{data.TAX_STATUS}</div>

            <div className="col-2">
              <b> Address 2 :</b>
            </div>
            <div className="col-4">{data.ADD2}</div>
          </div>

          <div className="row">
            <div className="col-2">
              <b>Phone Res :</b>
            </div>
            <div className="col-4">{data.PHONE_RES}</div>

            <div className="col-2">
              <b> Address 3 :</b>
            </div>
            <div className="col-4">{data.ADD3}</div>
          </div>

          <div className="row">
            <div className="col-2">
              <b>Phone Office :</b>
            </div>
            <div className="col-4">{data.PHONE_OFF}</div>

            <div className="col-2">
              <b> City :</b>
            </div>
            <div className="col-4">{data.CITY}</div>
          </div>

          <div className="row">
            <div className="col-2">
              <b>Mobile No :</b>
            </div>
            <div className="col-4">{data.MOBILE}</div>

            <div className="col-2">
              <b> PIN Code :</b>
            </div>
            <div className="col-4">{data.PINCODE}</div>
          </div>

          <div className="row">
            <div className="col-2">
              <b>E-Mail :</b>
            </div>
            <div className="col-4">{data.EMAIL}</div>

            <div className="col-2">
              <b> Join Name 1 :</b>
            </div>
            <div className="col-4">{data.JTNAME1}</div>
          </div>

          <div className="row">
            <div className="col-2">
              <b>Holding Pattern:</b>
            </div>
            <div className="col-4">{data.HOLDING}</div>

            <div className="col-2">
              <b> Join Name 2 :</b>
            </div>
            <div className="col-4">{data.JTNAME2}</div>
          </div>

          <div className="row">
            <div className="col-2">
              <b>Pan (Jt1) :</b>
            </div>
            <div className="col-4">{data.JT1_PAN}</div>

            <div className="col-2">
              <b> Nominee 1 :</b>
            </div>
            <div className="col-4">{data.NOMINEE1}</div>
          </div>

          <div className="row">
            <div className="col-2">
              <b>Pan (Jt2) :</b>
            </div>
            <div className="col-4">{data.JT2_PAN}</div>

            <div className="col-2">
              <b> Nominee 2 :</b>
            </div>
            <div className="col-4">{data.NOMINEE2}</div>
          </div>

          <div className="row">
            <div className="col-2">
              <b>Nominee 3 :</b>
            </div>
            <div className="col-4">{data.NOMINEE3}</div>

            <div className="col-2">
              <b> Bank Name :</b>
            </div>
            <div className="col-4">{data.BANK}</div>
          </div>

          <div className="row">
            <div className="col-2">
              <b>Guardian's Name :</b>
            </div>
            <div className="col-4">{data.GUARD_NAME}</div>

            <div className="col-2">
              <b> A/C Type :</b>
            </div>
            <div className="col-4">{data.AC_TYPE}</div>
          </div>

          <div className="row">
            <div className="col-2">
              <b>A/C No :</b>
            </div>
            <div className="col-4">{data.BANKACCOUNt}</div>

            <div className="col-2">
              <b>IFSC :</b>
            </div>
            <div className="col-4">{data.IFSC}</div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={handleClose}>
            Exit
          </Button>
          {/* <Button variant="primary" onClick={handleClose}>
            Save
          </Button> */}
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default DetailsPopup;
