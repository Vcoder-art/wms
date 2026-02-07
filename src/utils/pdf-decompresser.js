import axios from "axios";
import { Http, http } from "../http";
import toast from "react-hot-toast";

export const DownloadGzipPdf = async (api, data) => {
  try {
    const response = await axios.post(
      "https://wms.bfccapital.com/api" + api,
      data,
      {
        responseType: "arraybuffer", // Get binary data
        headers: {
          "Content-Type": "application/json", // Send JSON data
        },
      }
    );

    const disposition = response.headers["content-disposition"];
    let filename = "download.pdf"; // fallback

    const match = disposition && disposition.match(/filename="(.+?)"/);
    if (match && match[1]) {
      filename = match[1];
    }

    const blob = new Blob([response.data], { type: "application/pdf" });

    // Create URL and trigger download
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    Http.loader(false);
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  } catch (error) {
    Http.loader(false);
    toast.error("Failed to download file.")
    console.error("Error downloading file:", error);
  }
};
