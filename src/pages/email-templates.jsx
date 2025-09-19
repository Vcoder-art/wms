// src/pages/EmailManagerPage.jsx
import { useTemplates } from "../email-scheduler";
import { Link } from "react-router-dom";
import { Table, Card, Button, Badge } from "react-bootstrap";
import { BsEye, BsTrash } from "react-icons/bs";
import { FaMailBulk } from "react-icons/fa";

export default function EmailManagerPage() {
  const { templates, deleteTemplate } = useTemplates();

  // Mock scheduled emails
  const scheduledEmails = [
    {
      id: 1,
      subject: "Welcome Email",
      recipient: "user@example.com",
      date: "2025-09-10 10:30 AM",
      status: "Scheduled",
    },
    {
      id: 2,
      subject: "Promo Blast",
      recipient: "team@example.com",
      date: "2025-09-11 9:00 AM",
      status: "Sent",
    },
  ];

  return (
    <main id="main" className="px-3 py-5 min-vh-100">
      {/* Header */}
      <header className="mb-5">
        <div className="d-flex align-items-center gap-3">
          <div
            className="bg-primary rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: 45, height: 45 }}
          >
            <FaMailBulk className="text-white" size={20} />
          </div>
          <div>
            <h2 className="fw-bold mb-0">Email Scheduler</h2>
            <p className="text-muted small mb-0">
              Keep track of your scheduled campaigns and manage templates with ease.
            </p>
          </div>
        </div>
      </header>

      {/* Scheduled Emails Section */}
      <section className="mb-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-semibold mb-0">📅 Scheduled Emails</h5>
          <Link to="/create-campaign">
            <Button variant="success" size="sm">
              + New Campaign
            </Button>
          </Link>
        </div>

        <Card className="shadow-sm border-0">
          <Card.Body>
            {scheduledEmails.length === 0 ? (
              <p className="text-muted small">No scheduled emails found.</p>
            ) : (
              <Table striped hover responsive size="sm" className="align-middle">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Subject</th>
                    <th>Recipient</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {scheduledEmails.map((email, idx) => (
                    <tr key={email.id}>
                      <td>{idx + 1}</td>
                      <td className="fw-semibold">{email.subject}</td>
                      <td>{email.recipient}</td>
                      <td>{email.date}</td>
                      <td>
                        <Badge
                          bg={email.status === "Scheduled" ? "primary" : "success"}
                          pill
                        >
                          {email.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </Card.Body>
        </Card>
      </section>

      {/* Templates Section */}
      <section>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-semibold mb-0">📂 Templates</h5>
          <Link to="/edit-or-create-template/new">
            <Button variant="primary" size="sm">
              + New Template
            </Button>
          </Link>
        </div>

        {templates.length === 0 ? (
          <p className="text-muted small">No templates found. Create one!</p>
        ) : (
          <div className="row g-3">
            {templates.map((t) => (
              <div key={t.uniqueId} className="col-sm-6 col-md-4 col-lg-3">
                <Card className="h-100 border-0 shadow-sm">
                  <Card.Body className="d-flex flex-column text-center p-3">
                    {/* Template Name */}
                    <div className="flex-grow-1 d-flex align-items-center justify-content-center">
                      <Card.Title className="mb-0 fs-6 fw-semibold text-dark">
                        {t.name}
                      </Card.Title>
                    </div>

                    {/* Buttons */}
                    <div className="d-flex justify-content-center gap-2 mt-3">
                      <Link to={`/edit-or-create-template/${t.uniqueId}`}>
                        <Button
                          variant="outline-primary"
                          size="sm"
                          className="px-2 py-1"
                        >
                          <BsEye size={14} className="me-1" />
                          Preview
                        </Button>
                      </Link>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        className="px-2 py-1"
                        onClick={() => deleteTemplate(t.uniqueId)}
                      >
                        <BsTrash size={14} className="me-1" />
                        Delete
                      </Button>
                    </div>
                  </Card.Body>

                  {/* Footer Category */}
                  {t.category && (
                    <div className="bg-primary text-white text-center py-1 rounded-bottom">
                      <small className="fw-semibold">{t.category}</small>
                    </div>
                  )}
                </Card>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
