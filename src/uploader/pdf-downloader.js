import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export async function downloadPdf(elementId, fileName) {
    const element = document.getElementById(elementId);
    const canvas = await html2canvas(element, { scale: 2 }); // Higher scale for better quality
    const imgData = canvas.toDataURL('image/png');

    const pdf = new jsPDF('portrait', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pageWidth;
    const imgHeight = canvas.height * imgWidth / canvas.width;

    let y = 0;
    while (y < imgHeight) {
        pdf.addImage(imgData, 'PNG', 0, -y, imgWidth, imgHeight);
        y += pageHeight;
        if (y < imgHeight) pdf.addPage();
    }
    
    pdf.save(`${fileName}.pdf`);
}




// import html2pdf from 'html2pdf.js'
// import { Http } from '../http';

// export function downloadPdf(elementId, fileName) {
//     const content = document.getElementById(elementId);
//     Http.loader(true)
//     html2pdf(content, {
//         margin: 0.5,
//         fileName,
//         image: { type: 'jpeg', quality: 0.9 },
//         html2canvas: { scale: 3},
//         jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
//     }).then(()=>{
//         Http.loader(false)
//     })
// }