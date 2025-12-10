import { Http, http } from "../http";

export class SIPMiningCtrl {
  static getSipMiningData(body, dataSetter) {
    const request = http.post(Http.apis.getSipMiningData);
    request.setBody(body);
    Http.loader(true);

    request.call({
      next: (res) => {
        Http.loader(false);
        dataSetter(res.data.data.sipExpiry);
      },
      error: (error) => {
        Http.loader(false);
        console.log(error);
      },
    });
  }
}
