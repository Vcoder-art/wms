// src/pages/EmailManagerPage.jsx
import { useTemplates } from "../email-scheduler";
import { Link } from "react-router-dom";
import { Card, Button } from "react-bootstrap";
import { BsEye, BsTrash } from "react-icons/bs";
import { FaMailBulk } from "react-icons/fa";
import { CampaignCtrl } from "../email-scheduler";
import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom"
import ActionPopup from "../components/campaign-action-popup";


const { getCampaign } = CampaignCtrl;

export default function EmailManagerPage() {
  const { templates, deleteTemplate } = useTemplates();
  const [campaignList, setCampaignList] = useState([]);
  const navigate = useNavigate()

  const topScrollRef = useRef(null);
  const tableScrollRef = useRef(null);

  // 🔄 Scroll sync logic
  useEffect(() => {
    if (!topScrollRef.current || !tableScrollRef.current) return;

    const handleTopScroll = () => {
      if (tableScrollRef.current && topScrollRef.current) {
        tableScrollRef.current.scrollLeft = topScrollRef.current.scrollLeft;
      }
    };

    const handleTableScroll = () => {
      if (tableScrollRef.current && topScrollRef.current) {
        topScrollRef.current.scrollLeft = tableScrollRef.current.scrollLeft;
      }
    };

    const topScrollEl = topScrollRef.current;
    const tableScrollEl = tableScrollRef.current;

    topScrollEl.addEventListener("scroll", handleTopScroll);
    tableScrollEl.addEventListener("scroll", handleTableScroll);

    return () => {
      topScrollEl.removeEventListener("scroll", handleTopScroll);
      tableScrollEl.removeEventListener("scroll", handleTableScroll);
    };
  }, []);

  // 📡 Fetch campaigns
  useEffect(() => {
   fetchCampaignList()
  }, []);

  const fetchCampaignList = () =>{
     getCampaign(setCampaignList);
  }


  const createNewCampaign = () => {
    localStorage.removeItem("campaign_details")
    navigate("/create-campaign");
  }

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
              Keep track of your scheduled campaigns and manage templates with
              ease.
            </p>
          </div>
        </div>
      </header>

      {/* ====================== SCHEDULED EMAILS SECTION ====================== */}
      <section className="mb-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-semibold mb-0">📅 Scheduled Emails</h5>

          <Button variant="success" size="sm" onClick={createNewCampaign}>
            + New Campaign
          </Button>

        </div>

        <Card className="shadow-sm border-0">
          <Card.Body>
            {/* Scrollbar on top */}
            <div
              ref={topScrollRef}
              className="table-scrollbar-top mb-2"
              style={{
                overflowX: "auto",
                overflowY: "hidden",
                height: 16,
                backgroundColor: "#f8f9fa",
              }}
            >
              <div style={{ width: 3000, height: 1 }}></div>
            </div>

            {/* Scrollable table */}
            <div
              ref={tableScrollRef}
              style={{
                maxHeight: 400,
                overflowY: "auto",
                overflowX: "hidden",
              }}
            >
              <table
                className="table table-striped table-bordered table-hover table-sm mb-0"
                style={{ minWidth: 1700 }}
              >
                <thead className="table-light position-sticky top-0">
                  <tr>
                    <th>#</th>
                    <th>Name of Campaign</th>
                    <th>Frequency</th>
                    <th>Template</th>
                    <th>Purpose</th>
                    <th>Subject</th>
                    <th>Recipients</th>
                    <th>Start Date</th>
                    <th>Scheduled Time</th>
                    <th>Last Execution Time</th>
                    <th>Next Execution Time</th>
                    <th>Created Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {campaignList.length === 0 ? (
                    <tr>
                      <td
                        colSpan="13"
                        className="text-center text-muted py-4"
                        style={{
                          backgroundColor: "#f9f9f9",
                          fontStyle: "italic",
                        }}
                      >
                        No scheduled emails found.
                      </td>
                    </tr>
                  ) : (
                    campaignList.map((campaign, idx) => (
                      <tr key={campaign.id || idx}>
                        <td>{idx + 1}</td>
                        <td className="fw-semibold">
                          {campaign.campaignName}
                        </td>
                        <td>{campaign.frequency}</td>
                        <td>{campaign.templateName}</td>
                        <td>{campaign.purpose}</td>
                        <td>{campaign.campaignSubject}</td>
                        <td>{campaign.recipients}</td>
                        <td>{campaign.startDate}</td>
                        <td>{campaign.scheduledTime}</td>
                        <td>{campaign.lastExecutionTime}</td>
                        <td>{campaign.nextExecutionTime}</td>
                        <td>{campaign.createdDate}</td>
                        <td>
                          <ActionPopup
                          fetchCampaignList={fetchCampaignList}
                          id={campaign._id}
                        /></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card.Body>
        </Card>
      </section>

      {/* ====================== TEMPLATE SECTION ====================== */}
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
              <div key={t.templateId} className="col-sm-6 col-md-4 col-lg-3">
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
                      <Link to={`/edit-or-create-template/${t.templateId}`}>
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
                        onClick={() => deleteTemplate(t._id)}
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
