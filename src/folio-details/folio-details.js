import { Http, http } from "../http";

export class FolioDetailsController {

  static getFolios(client, setFolios) {
    const request = http.post(Http.apis.getFolioList);
    request.setBody({ name: client.Name, pan: client.Pan });
    Http.loader(true);
    request.call({
      next: (res) => {
        setFolios(
          FolioDetailsController.transformIntoLabelAndValue(
            FolioDetailsController.removeDuplicates(res.data.data, "FOLIO")
          )
        );

        Http.loader(false);
      },
      error: (error) => {
        setFolios([]);
        Http.loader(false);
      },
    });
  }

  static getSchemes(clientObject, setFolioDetails) {
    const request = http.post(Http.apis.getFolioSchemes);
    request.setBody({
      folio: clientObject.label,
      rta: clientObject.value.split("/")[0],
    });
    Http.loader(true);
    request.call({
      next: (res) => {
        setFolioDetails(res.data);
        Http.loader(false);
      },
      error: (error) => {
        setFolioDetails([]);
        Http.loader(false);
      },
    });
  }

  static transformIntoLabelAndValue(data) {
    return data.map((el) => ({
      label: el["FOLIO"],
      value: `${el["RTA"]}/${el["FOLIO"]}`,
    }));
  }

  static removeDuplicates(data, key) {
    const tempSet = new Set();
    return data.filter((el) => {
      if (tempSet.has(el[key])) {
        return false;
      }
      tempSet.add(el[key]);
      return true;
    });
  }
}
