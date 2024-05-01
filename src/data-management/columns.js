export const columns = [
  {
    name: "SCHEME",
    sortable: true,
    selector: (row) => row.SCHEME,
    cell: (row) => row.SCHEME_NAME,
  },
  {
    name: "Folio",
    selector: (row) => row.FOLIO,
    cell: (row) => row.FOLIO_NAME,
  },

  {
    name: "Applicant",
    sortable: true,
    selector: (row) => row.NAME,
  },
  {
    name: "Pan",
    selector: (row) => row.PAN,
  },
  {
    name: "AUM",
    selector: (row) => row.UNIT,
  },
  {
    name: "Valuation Date",
    selector: (row) => row.DATE,
  },
];



