
import { downloadPdf } from "../uploader/pdf-downloader"; // adjust path if needed

export default function FloatingDownloadButton() {
  const handleDownload = () => {
    downloadPdf("run", "MyReport"); // 👈 make sure this id exists
  };

  return (
    <button onClick={handleDownload} className="floating-btn">
      ⬇️
    </button>
  );
}
