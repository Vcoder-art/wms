import { useState } from "react";

export default function ReportGenerator() {
  const [reportType, setReportType] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!reportType) {
      alert("Please select a report type");
      return;
    }
    alert(`Generating ${reportType.toUpperCase()} report...`);
    // TODO: Replace with your API call or report generation logic
  };

  return (
     <main id="main">
          <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow-lg rounded-4" style={{ maxWidth: "400px", width: "100%" }}>
        <div className="card-body p-4">
          <h4 className="card-title text-center mb-3">Report Generator</h4>
          <p className="text-muted text-center small mb-4">
            Choose the type of report you want to generate.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label d-block">Select Report Type</label>

              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="reportType"
                  id="pdf"
                  value="pdf"
                  checked={reportType === "pdf"}
                  onChange={(e) => setReportType(e.target.value)}
                />
                <label className="form-check-label" htmlFor="pdf">
                  📄 PDF Report
                </label>
              </div>

              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="reportType"
                  id="excel"
                  value="excel"
                  checked={reportType === "excel"}
                  onChange={(e) => setReportType(e.target.value)}
                />
                <label className="form-check-label" htmlFor="excel">
                  📊 Excel Report
                </label>
              </div>
            </div>

            <div className="d-grid gap-2">
              <button type="submit" className="btn btn-primary btn-sm">
                Apply
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
     </main>
  
  );
}
