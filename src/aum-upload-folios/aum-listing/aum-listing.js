import { Http, http } from "../../http";

export class AumListing {
  static getAumList(setAumList) {
    const request = http.get(Http.apis.getAumList);
    Http.loader(true);
    request.call({
      next: (res) => {
        setAumList(AumListing.sortingAlpha(res.data.data.amcList));
        Http.loader(false);
      },
      error: (error) => {
        setAumList([]);
        Http.loader(false);
      },
    });
  }

  static getAumSchemes(selectedAMCs, setSchemes) {
    const request = http.post(Http.apis.getAumScheme);
    request.setBody({ amc: selectedAMCs });
    Http.loader(true);
    request.call({
      next: (res) => {
        setSchemes(res.data.data.schemeList);
      },
      error: (error) => {
        Http.loader(false);
        setSchemes([]);
      },
    });
  }

  static sortingAlpha(data) {
    data.sort((a, b) => {
      if (a.AMC_SHORTNAME < b.AMC_SHORTNAME) {
        return -1;
      } else if (a.AMC_SHORTNAME > b.AMC_SHORTNAME) {
        return 1;
      } else {
        return 0;
      }
    });

    return data;
  }
}
