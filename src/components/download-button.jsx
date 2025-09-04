import { useState } from "react";
import { downloadPdf } from "../uploader/pdf-downloader"; // adjust path
import {  BsFileEarmarkPdfFill, BsFileEarmarkExcelFill } from "react-icons/bs";
import { FaFileDownload } from "react-icons/fa";

export default function FloatingDownloadButtons({ exportExcel }) {
  const [open, setOpen] = useState(false);

  const handlePdfDownload = () => {
    downloadPdf("run", "MyReport");
  };

  const handleExcelDownload = () => {
    exportExcel();
  };

  return (
    <div className="position-fixed bottom-0 end-0 p-4">
      <div className="d-flex flex-column align-items-end gap-2">
        {open && (
          <>
            <button
              onClick={handlePdfDownload}
              className="btn btn-danger shadow-sm rounded-pill px-3 d-flex align-items-center"
            >
              <BsFileEarmarkPdfFill size={18} />
              <span className="ms-2 small">PDF</span>
            </button>
            <button
              onClick={handleExcelDownload}
              className="btn btn-success shadow-sm rounded-pill px-3 d-flex align-items-center"
            >
              <BsFileEarmarkExcelFill size={18} />
              <span className="ms-2 small">Excel</span>
            </button>
          </>
        )}

        {/* Main Floating Button */}
        <div
          onClick={() => setOpen(!open)}
          className="mb-2 rounded-circle shadow-lg d-flex align-items-center justify-content-center"
           style={{ cursor:"pointer" ,width: "46px", height: "46px",backgroundColor:"black" }}
        >
          {open ? <FaFileDownload color="orange" size={20}/> : <FaFileDownload color="white" size={20} />}
        </div>
      </div>
    </div>
  );
}
