import { Card } from "react-bootstrap";

const ListOfTemplates = ({ templates, selectedTemplate, setSelectedTemplate }) => {
  return (
    <div className="mt-4">
      {templates.length === 0 ? (
        <p className="text-muted small">No templates found. Create one!</p>
      ) : ( 
        <div className="row g-3">
          {templates.map((t) => {
            const isSelected = selectedTemplate === t.templateId;

            return (
              <div
                key={t.templateId}
                className="col-sm-6 col-md-4 col-lg-3"
                onClick={() => setSelectedTemplate(t.templateId)} // ✅ select template
                style={{ cursor: "pointer" }}
              >
                <Card
                  className={`h-100 border-2 shadow-sm ${
                    isSelected ? "border-primary" : "border-0"
                  }`}
                >
                  <Card.Body className="d-flex flex-column text-center p-3">
                    {/* Template Name */}
                    <div className="flex-grow-1 d-flex align-items-center justify-content-center">
                      <Card.Title
                        className={`mb-0 fs-6 fw-semibold ${
                          isSelected ? "text-primary" : "text-dark"
                        }`}
                      >
                        {t.name}
                      </Card.Title>
                    </div>
                  </Card.Body>

                  {/* Footer Category */}
                  {t.category && (
                    <div
                      className={`text-center py-1 rounded-bottom ${
                        isSelected ? "bg-primary text-white" : "bg-light text-dark"
                      }`}
                    >
                      <small className="fw-semibold">{t.category}</small>
                    </div>
                  )}
                </Card>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ListOfTemplates;
