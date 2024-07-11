import React from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

function UnmappedRMList({ show, setShow, data }) {
  const handleClose = () => setShow(false);

  return (
    <>
      <Modal show={show} onHide={handleClose} size="xl" centered>
        <Modal.Header closeButton>
          <Modal.Title>Unmapped Client List</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <table className="table" id="printedData">
            <thead>
              <tr>
                <th>Name</th>
                <th>Pan</th>
                <th>Mobile</th>
                <th>Email</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {data.map((el) => (
                <tr key={el.PAN}>
                  <td>{el.NAME}</td>
                  <td>{el.PAN}</td>
                  <td>{el.MOBILE}</td>
                  <td>{el.EMAIL}</td>
                  <td>{el.DATE}</td>
                </tr>
              ))}
            </tbody>
          </table>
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

export default UnmappedRMList;
