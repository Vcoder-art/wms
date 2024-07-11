import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import AreYouSureSound from "../assets/music/are-you-sure.mp3";
import GoodSound from "../assets/music/good.mp3";

function AreYouSure({ show, setShow, callBack, message }) {
  const handleClose = (result) => {
    const audio = new Audio(GoodSound);
    audio.play();
    setShow(false);
    callBack(result);
  };

  if (show) {
    const audio = new Audio(AreYouSureSound);
    audio.play();
  }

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
