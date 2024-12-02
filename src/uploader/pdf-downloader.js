import html2pdf from 'html2pdf.js'
import { Http, http } from "../http";

export function downloadPdf(elementId, fileName) {
    const content = document.getElementById(elementId);
    Http.loader(true)
    html2pdf(content, {
        margin: 0.5,
        fileName,
        image: { type: 'jpeg', quality: 1 },
        html2canvas: { scale: 3},
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    }).then(()=>{
        Http.loader(false)
    })
}