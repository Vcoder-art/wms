import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export async function downloadPdf(elementId, fileName) {
  const element = document.getElementById(elementId);

  // Higher scale = sharper text, but bigger canvas
  const canvas = await html2canvas(element, { scale: 2, useCORS: true });

  const pdf = new jsPDF("p", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const imgWidth = pageWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  // Temp canvas for slicing
  const pageCanvas = document.createElement("canvas");
  const pageCtx = pageCanvas.getContext("2d");

  // Height of one PDF page in canvas pixels
  const pageCanvasHeight = (canvas.width * pageHeight) / pageWidth;
  pageCanvas.width = canvas.width;
  pageCanvas.height = pageCanvasHeight;

  while (heightLeft > 0) {
    // Clear before reusing canvas
    pageCtx.clearRect(0, 0, pageCanvas.width, pageCanvas.height);

    // Copy slice of original canvas
    pageCtx.drawImage(
      canvas,
      0,
      position,
      canvas.width,
      pageCanvasHeight,
      0,
      0,
      pageCanvas.width,
      pageCanvas.height
    );

    // Convert slice → JPEG (smaller size than PNG)
    const imgData = pageCanvas.toDataURL("image/jpeg", 0.85);

    // Add to PDF
    pdf.addImage(imgData, "JPEG", 0, 0, pageWidth, pageHeight);

    heightLeft -= pageHeight;
    position += pageCanvasHeight;

    if (heightLeft > 0) pdf.addPage();
  }

  pdf.save(`${fileName}.pdf`);
}


