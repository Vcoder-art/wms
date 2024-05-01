import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

function AreYouSure({ show, setShow, callBack ,message}) {
  const handleClose = (result) => {
    setShow(false);
    callBack(result);
  };

  return (
    <>
      <Modal
        className="text-center"
        show={show}
        onHide={handleClose}
        size="sm"
        centered
      >
        <Modal.Body>
          <h6>{message}</h6>
        </Modal.Body>
        <div className="d-flex justify-content-around pb-3">
          <Button variant="danger" onClick={() => handleClose(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => handleClose(true)}>
            Ok
          </Button>
        </div>
      </Modal>
    </>
  );
}

export default AreYouSure;
