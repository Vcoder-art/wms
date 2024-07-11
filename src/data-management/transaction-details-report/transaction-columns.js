export const transactionColumns = [
  // {
  //   label: <input type="checkbox" />,
  //   field: "check",
  //   width: "500",
  // },,
  {
    name: "Date",
    selector: (row) => row.navdate,
    sortable: true,
  },

  {
    name: "Nature",
    selector: (row) => row.desc,
    sortable: true,
  },
  {
    name: "Amount",
    selector: (row) => row.amount,
    sortable: true,
  },
  {
    name: "NAV/Rate",
    selector: (row) => row.nav,
    sortable: true,
  },
  {
    name: "Unit/Nos",
    selector: (row) => row.unit,
    sortable: true,
  },
  {
    name: "Balance",
    selector: (row) => row.balance,
    sortable: true,
  },
];
