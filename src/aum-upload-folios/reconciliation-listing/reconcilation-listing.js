import { Http, http } from "../../http";

export class ReconciliationListing {
  static getReconciliationListing(setReconciliationlist) {
    const codes = JSON.parse(sessionStorage.getItem("schemesCodes"));
    const request = http.post(Http.apis.aumCalculate);
    request.setBody({ productCode: codes });

    Http.loader(true);
    request.call({
      next: (res) => {
        setReconciliationlist(ReconciliationListing.transform(res.data.data));
        Http.loader(false);
      },
      error: (error) => {
        Http.loader(false);
        setReconciliationlist({ missing: [], unmatched: [] });
      },
    });
  }

  static transform(data) {
    const missing = [];
    const unmatched = [];

    data.forEach((el) => {
      if (el.difference_in_unit) {
        el.difference_in_unit = el.difference_in_unit.toFixed(3);
      }

      el.path = "reconcilation";

      const temp = (
        <span
          className="text-primary ps-2"
          role="button"
          onClick={() => {
            sessionStorage.setItem("transaction", JSON.stringify(el));
            window.open("/transaction-detail-report", "_blank");
          }}
        >
          show details
        </span>
      );

      el.hyper_scheme = temp;

      if (el.status === "unmatched") {
        unmatched.push(el);
      } else if (el.status === "missing") {
        missing.push(el);
      }
    });
    return { missing, unmatched };
  }
}
