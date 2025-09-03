import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export async function downloadPdf(elementId, fileName) {
  const element = document.getElementById(elementId);

  // Smaller scale reduces image size but still good quality
  const canvas = await html2canvas(element, { scale: 1.5 });

  const imgData = canvas.toDataURL("image/jpeg", 0.8); // JPEG + compression
  const pdf = new jsPDF("p", "mm", "a4");

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  // Dimensions in PDF for image
  const imgWidth = pageWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  // Add first page
  pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;

  // Add remaining pages
  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
  }

  pdf.save(`${fileName}.pdf`);
}
