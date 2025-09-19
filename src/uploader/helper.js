import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";

// attach the fonts to pdfMake
pdfMake.vfs = pdfFonts.vfs;

export default pdfMake;