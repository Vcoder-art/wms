import toast from "react-hot-toast";
import { Http, http } from "../http";

export class RMappingCtrl {
  static getRmUsers(callBack) {
    const request = http.get(Http.apis.rmUsers);
    Http.loader(true);
    request.call({
      next: (res) => {
        callBack(RMappingCtrl.transformToLabelAndValue(res.data.data.list));
        Http.loader(false);
      },
      error: (error) => {
        console.log(error);
        Http.loader(false);
      },
    });
  }

  static RmMapping(
    { rm, clientname, pan, rmid, gpan, userid },
    setRmClients,
    setClientDetails
  ) {
    const request = http.post(Http.apis.rmMapping);
    request.setBody({ rm, clientname, pan, rmid, gpan, userid });

    Http.loader(true);
    request.call({
      next: (res) => {
        setClientDetails("");
        RMappingCtrl.rmClientList(rm, setRmClients);
        toast.success("Client map successfully.");
        Http.loader(false);
      },
      error: (error) => {
        toast.error("Failed to map.");
        Http.loader(false);
      },
    });
  }

  static transformToLabelAndValue(data) {
    return data.map((el) => {
      return { label: el.NAME, value: el.RMID };
    });
  }

  static searchNameOrPan(data, setNameOrPanList) {
    const request = http.post(Http.apis.searchNameOrPanForRMmapping);
    request.setBody({ name: data });

    Http.loader(true);
    request.call({
      next: (res) => {
        setNameOrPanList(RMappingCtrl.dataTransformForSearch(res.data.data));
        Http.loader(false);
      },
      error: (error) => {
        setNameOrPanList([]);
        Http.loader(false);
      },
    });
  }

  static dataTransformForSearch = (data) => {
    const alreadyVisited = new Set();
    const tempArray = [];

    data.forEach((el) => {
      // if (!el.PAN) {
      //   return;
      // }

      if (alreadyVisited.has(`${el.INVNAME}/${el.PAN}/${el.GPAN}`)) {
        return false;
      }
      alreadyVisited.add(`${el.INVNAME}/${el.PAN}/${el.GPAN}`);
      tempArray.push({
        value: {
          Name: el.INVNAME,
          Pan: el.PAN,
          Gpan: el.GPAN,
          userid: el.USER_ID,
        },
        label: `${el.INVNAME}/${el.PAN ? el.PAN : "G-" + el.GPAN}`,
      });
      return true;
    });

    return tempArray;
  };

  static rmClientList(rm, setRmClients) {
    const request = http.post(Http.apis.rmClientList);
    request.setBody({ rm });

    Http.loader(true);
    request.call({
      next: (res) => {
        setRmClients(res.data.data.list);
        Http.loader(false);
      },
      error: (error) => {
        setRmClients([]);
        Http.loader(false);
        toast.error("Failed to fetch.");
      },
    });
  }

  static clientDetails(data, setClientDetails) {
    const request = http.post(Http.apis.clientSearch);
    request.setBody({ pan: data.Pan, gpan: data.Gpan, name: data.Name });
    Http.loader(true);
    request.call({
      next: (res) => {
        Http.loader(false);
        setClientDetails(res.data.mappedRm);
      },
      error: (error) => {
        Http.loader(false);
        setClientDetails("");
      },
    });
  }

  static getUnmappedRmList(setUnmappedRMList) {
    const request = http.get(Http.apis.unmappedRmList);
    Http.loader(true);
    request.call({
      next: (res) => {
        Http.loader(false);
        setUnmappedRMList(res.data.data.unmappedClients);
      },
      error: () => {
        Http.loader(false);
        setUnmappedRMList([]);
      },
    });
  }
}
