
export const columns = [
  {
    name: <span className="ps-3">Date</span>,
    selector: (row) => row.navdate,
    sortable: true,
  },

  {
    name: "Nature",
    selector: (row) => row.desc,
  },
  {
    name: "Amount",
    selector: (row) => row.amount,
  },
  {
    name: "NAV/Rate",
    selector: (row) => row.nav,
  },
  {
    name: "Unit/Nos",
    selector: (row) => row.unit,
  },
  {
    name: "Balance",
    selector: (row) => row.balance,
  },
];