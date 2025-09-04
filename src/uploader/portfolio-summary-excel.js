import ExcelJS from "exceljs"


export const excelForPortfolio = async ( data,ownerName) => {

    const workbook = new ExcelJS.Workbook()
    const worksheet = workbook.addWorksheet("sheet1")

    //add row and format cells
    const row = worksheet.addRow([data.company]);
    const row2 = worksheet.addRow([data.asondate]);
    const row3 = worksheet.addRow([data.owner, data.rm, data.reportdate])
    const row4 = worksheet.addRow(data.header)
    portfolioFormatter(data, worksheet)


    row.getCell(1).font = { bold: true, color: { argb: "00008B" } }
    row2.getCell(1).font = { bold: true, color: { argb: "00008B" } }
    row3.getCell(1).font = { bold: true }
    row3.getCell(2).font = { bold: true }
    row3.getCell(3).font = { bold: true }


    row4.eachCell((cell) => {
        cell.font = { bold: true, color: { argb: "B85042" } };  // Bold text with red color
        cell.alignment = { vertical: 'middle', horizontal: 'center' };  // Center align text
        cell.fill = {  // Light blue background fill
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'E7E8D1' }
        };
        cell.border = {  // Add a thin border around each cell
            top: { style: 'thin' },
            left: { style: 'thin' },
            bottom: { style: 'thin' },
            right: { style: 'thin' }
        };

        const cellAddress = cell.address;  // e.g., "A4", "B4", etc.
        const nextRowAddress = `${cellAddress[0]}5`;  // Merge with row below
        worksheet.mergeCells(`${cellAddress}:${nextRowAddress}`);

    });
    worksheet.columns.forEach(column => {
        let maxLength = 15;  // Set a minimum width
        column.eachCell({ includeEmpty: true }, cell => {
            const cellLength = cell.value ? cell.value.toString().length : 10;
            maxLength = Math.max(maxLength, cellLength);
        });
        column.width = maxLength + 2;  // Add padding for better spacing
    });


    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: 'application/octet-stream' })
    const url = URL.createObjectURL(blob)

    const link = document.createElement("a")
    link.href = url;
    link.download =  `${ownerName.replace(/ /g,"-")}.xlsx`
    link.click()
}


const portfolioFormatter = (data, worksheet) => {
    worksheet.addRow([""])
    data.portfolioValue.forEach(el => {
        const r1 = worksheet.addRow([`${el.name} ${el.pan ? "("+el.pan+")" : ""}`])
        r1.getCell(1).font = { bold: true, color: { argb: "562B00" } }

        //its for debt only
        if (el.Debt.length > 0) {
            const rd1 = worksheet.addRow(["Debt"])
            rd1.getCell(1).font = { bold: true, color: { argb: "B85042" } }
            el.Debt.forEach(el => {
                worksheet.addRow(Object.values(el))
            })
            worksheet.addRow([""])
            const rd2 = worksheet.addRow(["Debt Total", "", "", el.totaldebt.purchase, "", el.totaldebt.currentValue, el.totaldebt.gainLoss,el.totaldebt.days,el.totaldebt.absoluteReturn,el.totaldebt.cagr])

            rd2.eachCell((cell) => {
                cell.font = { bold: true, color: { argb: "B85042" } };  // Bold text with red color
                cell.fill = {  // Light blue background fill
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: { argb: 'E7E8D1' }
                };
            })

            worksheet.addRow([""])
        }


        //its for equity only 
        const r2 = worksheet.addRow(["Equity"])
        r2.getCell(1).font = { bold: true, color: { argb: "B85042" } }
        el.Equity.forEach(el => {
            worksheet.addRow(Object.values(el))
        })
        worksheet.addRow([""])
        const r3 = worksheet.addRow(["Equity Total", "", "", el.totalequity.purchase, "", el.totalequity.currentValue, el.totalequity.gainLoss,el.totalequity.days,el.totalequity.absoluteReturn,el.totalequity.cagr])

        r3.eachCell((cell) => {
            cell.font = { bold: true, color: { argb: "B85042" } };  // Bold text with red color
            cell.fill = {  // Light blue background fill
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'E7E8D1' }
            };
        })

        worksheet.addRow([""])

        const r4 = worksheet.addRow([`${el.name.toUpperCase()} Total`, "", "", el.clientTotal.purchase, "", el.clientTotal.currentValue, el.clientTotal.gainLoss, el.clientTotal.days,el.clientTotal.absoluteReturn,el.clientTotal.cagr])
        r4.eachCell((cell) => {
            cell.font = { bold: true, color: { argb: "B85042" } };  // Bold text with red color
            cell.fill = {  // Light blue background fill
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'E7E8D1' }
            };
        })
        worksheet.addRow([""])

    })

    //grand total
    const r5 = worksheet.addRow(["Grand Total", "", "", data.grandTotal.purchase, "", data.grandTotal.currentValue, data.grandTotal.gainLoss, data.grandTotal.days, data.grandTotal.absoluteReturn,data.grandTotal.cagr])
    r5.eachCell((cell) => {
        cell.font = { bold: true, color: { argb: "B85042" } };  // Bold text with red color
        cell.fill = {  // Light blue background fill
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'E7E8D1' }
        };
    })
    worksheet.addRow([""])
}