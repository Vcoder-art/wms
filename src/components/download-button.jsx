import { useState } from "react";
import { downloadPdf } from "../uploader/pdf-downloader"; // adjust path
import { BsFileEarmarkPdfFill, BsFileEarmarkExcelFill } from "react-icons/bs";
import { FaFileDownload } from "react-icons/fa";
import { DownloadGzipPdf } from "../utils/pdf-decompresser";
import { Http } from "../http";

export default function FloatingDownloadButtons({ exportExcel, user, getYesterday }) {
  const [open, setOpen] = useState(false);

  const handlePdfDownload = (type) => {
    const pdfSummaryData = {
      pan: user.pan,
      name: user.mappedname,
      userid: user.userid,
      rmid: user.rmid,
      as_on_date: getYesterday(),
      data1: [user.userid, ...user.familymember.map(el => el.userid)]
    };
    Http.loader(true)
    const api = type === "summary" ? Http.apis.summaryPDF :Http.apis.testingPDF
    DownloadGzipPdf(api, pdfSummaryData)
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
              onClick={()=>handlePdfDownload("valuation")}
              className="btn btn-danger shadow-sm rounded-pill px-3 d-flex align-items-center"
            >
              <BsFileEarmarkPdfFill size={18} />
              <span className="ms-2 small">PDF Valuation</span>
            </button>


            <button
              onClick={()=>handlePdfDownload("summary")}
              className="btn btn-danger shadow-sm rounded-pill px-3 d-flex align-items-center"
            >
              <BsFileEarmarkPdfFill size={18} />
              <span className="ms-2 small">PDF Summary</span>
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
          style={{ cursor: "pointer", width: "46px", height: "46px", backgroundColor: "black" }}
        >
          {open ? <FaFileDownload color="orange" size={20} /> : <FaFileDownload color="white" size={20} />}
        </div>
      </div>
    </div>
  );
}
