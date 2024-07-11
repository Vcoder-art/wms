// export const  columns = [
//       {
//         label: <input type="Checkbox" />,
//         field: "checkbox",
//         sort: "asc",
//         width: 150,
//       },
//       {
//         label: "Applicant",
//         field: "NAME",
//         sort: "asc",
//         width: 150,
//       },
//       {
//         label: "Address",
//         field: "ADDRESS",
//         sort: "asc",
//         width: 150,
//       },
//       {
//         label: "Create Date",
//         field: "DATE",
//         sort: "asc",
//         width: 150,
//       },
//       {
//         label: "PAN",
//         field: "PAN",
//         sort: "asc",
//         width: 270,
//       },

//     ]

export const columns = [
  {
    name: "Applicant",
    selector: (row) => row.NAME,
    sortable: true,
  },
  {
    name: "Address",
    selector: (row) => row.ADDRESS,
    sortable: true,
  },
  {
    name: "Create Date",
    selector: (row) => row.DATE,
    sortable: true,
  },
  {
    name: "PAN",
    selector: (row) => row.PAN,
    sortable: true,
  },
];
