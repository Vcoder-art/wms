import html2pdf from 'html2pdf.js'

export function downloadPdf(elementId, fileName) {
    const content = document.getElementById(elementId);
    console.log("")
    html2pdf(content, {
        margin: 0.5,
        fileName,
        image: { type: 'jpeg', quality: 1 },
        html2canvas: { scale: 5 },
        jsPDF: { unit: 'in', format: 'a3', orientation: 'portrait' }
    })
}