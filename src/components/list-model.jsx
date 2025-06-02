import React, { useState } from "react";

const CheckboxModal = ({ showList, selected, setSelected }) => {
  const [showModal, setShowModal] = useState(false);

  const handleCheckboxChange = (value) => {
    setSelected((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  return (
    <>
      <button
        className="btn btn-primary mb-2 set-padding-font"
        onClick={() => setShowModal(true)}
      >
        Columns
      </button>

      {showModal && (
        <div
          className="modal d-block"
          tabIndex="-1"
          role="dialog"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
        >
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Select Options</h5>
                <button
                  type="button"
                  className="close btn"
                  onClick={() => setShowModal(false)}
                >
                  ×
                </button>
              </div>
              <div className="modal-body">
                {showList.map((el) => (
                  <div key={el.value} className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={`check-${el.value}`}
                      checked={selected.includes(el.value)}
                      onChange={() => handleCheckboxChange(el.value)}
                    />
                    <label
                      className="form-check-label"
                      htmlFor={`check-${el.value}`}
                    >
                      {el.label}
                    </label>
                  </div>
                ))}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CheckboxModal;
