import { toast } from "react-hot-toast";
import { Http, http } from "../http";

export class DataManagement {
  static getClientDetails(
    { Pan, Name },
    setClientDetails,
    getFullFolioDetails
  ) {
    const request = http.post(Http.apis.getClientDetails);
    request.setBody({
      pan: Pan,
      name: Name,
    });
    Http.loader(true);
    request.call({
      next: (res) => {
        setClientDetails(
          DataManagement.transform(
            res.data.data.clientDetails,
            getFullFolioDetails,
            null,
            setClientDetails
          )
        );
        Http.loader(false);
      },
      error: (error) => {
        setClientDetails([]);
        Http.loader(false);
      },
    });
  }

  static transform(
    data,
    getFullFolioDetails,
    setShortFolioDetails = null,
    setClientDetails
  ) {
    data.forEach((el) => {
      el.path = "data-management";

      el.SCHEME_NAME = (
        <span
          className="text-primary ps-2"
          role="button"
          onClick={() => {
            sessionStorage.setItem("transaction", JSON.stringify(el));
            window.open("/transaction-detail-report", "_blank");
          }}
        >
          Show Details
        </span>
      );

      el.FOLIO_NAME = (
        <span
          className="text-primary ps-2"
          role="button"
          onClick={() => getFullFolioDetails(el)}
        >
          {el.FOLIO}
        </span>
      );

      if (el.UNIT == undefined) {
        el.sync = (
          <span
            className="text-primary ps-2"
            role="button"
            onClick={() =>
              DataManagement.SyncSingleScheme(
                el,
                setShortFolioDetails,
                getFullFolioDetails,
                setClientDetails
              )
            }
          >
            Sync
          </span>
        );
      } else {
        el.sync = (
          <span className="text-dark ps-2" role="button">
            Sync
          </span>
        );
      }
    });
    return data;
  }

  static getFullFolioDetails(data, setFullFolioDetails, setPopup) {
    const request = http.post(Http.apis.getFullFolioDetails);
    request.setBody({
      rta: data.RTA,
      folio: data.FOLIO,
      product: data.PRODCODE,
    });

    Http.loader(true);
    request.call({
      next: (res) => {
        setFullFolioDetails(res.data.data.clientDetails);
        setPopup(true);
        Http.loader(false);
      },
      error: (error) => {
        setFullFolioDetails("");
        Http.loader(false);
      },
    });
  }

  static getShortFolioDetail(folio, setShortFolioDetails, getFullFolioDetails) {
    const request = http.post(Http.apis.folioShortDetail);
    request.setBody({
      searchvalue: folio.trim(),
    });

    Http.loader(true);
    request.call({
      next: (res) => {
        setShortFolioDetails(
          DataManagement.transform(
            res.data.data.folioDetails,
            getFullFolioDetails,
            setShortFolioDetails
          )
        );
        Http.loader(false);
      },
      error: (error) => {
        setShortFolioDetails([]);
        toast.error("Not Found!");
        Http.loader(false);
      },
    });
  }

  static SyncSingleScheme(
    user,
    setShortFolioDetails,
    getFullFolioDetails,
    setClientDetails
  ) {
    const request = http.post(Http.apis.syncSingleScheme);
   
    request.setBody({
      folio: user.FOLIO,
      productcode: user.PRODCODE,
      RTA: user.RTA,
      name: user.NAME,
      gpan: user.GPAN,
      pan: user.PAN,
      ACCORD_STATUS: user.STATUS,
      ACCORD_SCHEMECODE: user.SCHEMECODE,
      jointpan1 : user.JOINT1_PAN,
      jointpan2 : user.JOINT2_PAN
    });

    Http.loader(true);

    request.call({
      next: (res) => {
        if (setShortFolioDetails === null) {
          DataManagement.getClientDetails(
            { Pan: user.PAN, Name: user.NAME },
            setClientDetails,
            getFullFolioDetails
          );
        } else {
          DataManagement.getShortFolioDetail(
            user.FOLIO,
            setShortFolioDetails,
            getFullFolioDetails
          );
        }

        Http.loader(false);
        toast.success(res.data.message);
      },
      error: (error) => {
        Http.loader(false);
        toast.error(error.response.data.message);
      },
    });
  }
}
