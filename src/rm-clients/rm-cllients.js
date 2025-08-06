import { Http, http } from "../http";

export class RMClientsCTRL {
  
  static getClientList(callBack) {
    const request = http.post(Http.apis.rmLoginClients);
    Http.loader(true);
    request.call({
      next: (res) => {
        callBack(res.data.data.list);
        Http.loader(false);
      },
      error: (err) => {
        callBack([]);
        Http.loader(false);
      },
    });
  }
}
