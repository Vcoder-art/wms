import { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { ClientListCtrl } from "../client-list/client-list";

export default function EditUserModal({ show, handleClose, initialData, handleSave }) {
  const [form, setForm] = useState({
    email: "",
    add1: "",
    add2: "",
    add3: "",
    mobile: "",
    city: "",
    pincode: "",
    dob:""
  });

  const [validated, setValidated] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData.userid) {
      setLoading(true);
      ClientListCtrl.getClientDetailsByName(initialData.userid, (data) => {
        setForm(data);
        setLoading(false);
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;

    if (formEl.checkValidity() === false) {
      e.stopPropagation();
    } else {
      handleSave(form);
      handleClose();
    }

    setValidated(true);
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Edit User Info</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {loading ? (
          // 🔹 Skeleton Loader UI
          <div>
            <Skeleton height={30} className="mb-3" />
            <Skeleton height={30} className="mb-3" />
            <Skeleton height={30} className="mb-3" />
            <Skeleton height={30} className="mb-3" />
            <Skeleton height={30} className="mb-3" />
            <Skeleton height={30} className="mb-3" />
            <Skeleton height={30} className="mb-3" />
            <div className="d-flex justify-content-end gap-2 mt-3">
              <Skeleton width={70} height={35} />
              <Skeleton width={70} height={35} />
            </div>
          </div>
        ) : (
          // 🔹 Actual Form UI
          <Form noValidate validated={validated} onSubmit={handleSubmit}>
            {/* Email */}
            <Form.Group className="mb-2">
              <Form.Label className="mb-1" style={{ fontSize: "0.8rem" }}>
                Email
              </Form.Label>
              <Form.Control
                required
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                size="sm"
              />
              <Form.Control.Feedback type="invalid">
                Please provide a valid email.
              </Form.Control.Feedback>
            </Form.Group>

            {/* Email */}
            <Form.Group className="mb-2">
              <Form.Label className="mb-1" style={{ fontSize: "0.8rem" }}>
                DOB
              </Form.Label>
              <Form.Control
                required
                type="date"
                name="dob"
                placeholder="DOB"
                value={form.dob ? new Date(form.dob).toISOString().split("T")[0] : ""}
                onChange={handleChange}
                size="sm"
              />

              <Form.Control.Feedback type="invalid">
                Please provide a valid DOB.
              </Form.Control.Feedback>
            </Form.Group>





            {/* Address 1 */}
            <Form.Group className="mb-2">
              <Form.Label className="mb-1" style={{ fontSize: "0.8rem" }}>
                Address 1
              </Form.Label>
              <Form.Control
                required
                type="text"
                name="add1"
                placeholder="Address 1"
                value={form.add1}
                onChange={handleChange}
                size="sm"
              />
              <Form.Control.Feedback type="invalid">
                Address 1 is required.
              </Form.Control.Feedback>
            </Form.Group>

            {/* Address 2 */}
            <Form.Group className="mb-2">
              <Form.Label className="mb-1" style={{ fontSize: "0.8rem" }}>
                Address 2
              </Form.Label>
              <Form.Control
                type="text"
                name="add2"
                placeholder="Address 2 (optional)"
                value={form.add2}
                onChange={handleChange}
                size="sm"
              />
            </Form.Group>

            {/* Address 3 */}
            <Form.Group className="mb-2">
              <Form.Label className="mb-1" style={{ fontSize: "0.8rem" }}>
                Address 3
              </Form.Label>
              <Form.Control
                type="text"
                name="add3"
                placeholder="Address 3 (optional)"
                value={form.add3}
                onChange={handleChange}
                size="sm"
              />
            </Form.Group>

            {/* Mobile */}
            <Form.Group className="mb-2">
              <Form.Label className="mb-1" style={{ fontSize: "0.8rem" }}>
                Mobile
              </Form.Label>
              <Form.Control
                required
                type="tel"
                name="mobile"
                placeholder="Mobile (10 digits)"
                value={form.mobile}
                onChange={handleChange}
                size="sm"
                pattern="^\d{10}$"
              />
              <Form.Control.Feedback type="invalid">
                Please enter a valid Indian mobile number (e.g. 9876543210).
              </Form.Control.Feedback>
            </Form.Group>

            {/* City */}
            <Form.Group className="mb-2">
              <Form.Label className="mb-1" style={{ fontSize: "0.8rem" }}>
                City
              </Form.Label>
              <Form.Control
                required
                type="text"
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
                size="sm"
              />
              <Form.Control.Feedback type="invalid">
                City is required.
              </Form.Control.Feedback>
            </Form.Group>

            {/* Pincode */}
            <Form.Group className="mb-2">
              <Form.Label className="mb-1" style={{ fontSize: "0.8rem" }}>
                Pincode
              </Form.Label>
              <Form.Control
                required
                type="text"
                name="pincode"
                placeholder="Pincode (6 digits)"
                value={form.pincode}
                onChange={handleChange}
                size="sm"
                pattern="^[0-9]{6}$"
              />
              <Form.Control.Feedback type="invalid">
                Please enter a valid 6-digit pincode.
              </Form.Control.Feedback>
            </Form.Group>

            <Modal.Footer className="py-2">
              <Button variant="danger" size="sm" onClick={handleClose}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" type="submit">
                Save
              </Button>
            </Modal.Footer>
          </Form>
        )}
      </Modal.Body>
    </Modal>
  );
}
