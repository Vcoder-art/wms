export const columns = [
  {
    label: "Scheme/Company",
    field: "scheme",
    sort: "asc",
    width: "500",
  },
  {
    label: "Folio",
    field: "folio",
    sort: "asc",
    width: 200,
  },
  {
    label: "Balance Units",
    field: "unit",
    sort: "asc",
    width: 150,
  },
  {
    label: "Purchase",
    field: "purchase",
    sort: "asc",
    width: 150,
  },
  {
    label: "Current NAV",
    field: "cnav",
    sort: "asc",
    width: 270,
  },
  {
    label: "Current Value",
    field: "currentvalue",
    sort: "asc",
    width: 200,
  },
  {
    label: "Gain/Loss",
    field: "gain_loss",
    sort: "asc",
    width: 200,
  },
  {
    label: "Days",
    field: "days",
    sort: "asc",
    width: 200,
  },
  {
    label: "Absolute Return %",
    field: "absolute",
    sort: "asc",
    width: 200,
  },
  {
    label: "CAGR %",
    field: "finalcagr",
    sort: "asc",
    width: 200,
  },
];

export const totalrow =   {
    scheme: <b className="ms-3">Total</b>,
    folio: " ",
    balance_unit: " ",
    purchase: <b>150006</b>,
    current_nav: "",
    current_value: <b>4999.1</b>,
    gain_loss: <b>4150</b>,
    days: "",
    absolute_return: "",
    cagr: <b>40.55</b>,
  }