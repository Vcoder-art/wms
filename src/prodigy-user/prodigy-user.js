import { Http, http } from "../http";

export class ProdigyUser {

  static searchUserViaNameAndEmail(applicant, callBack) {
    const request = http.post(Http.apis.getUserByNameAndEmail);
    request.setBody({ name: applicant });
    Http.loader(true);
    request.call({
      next: (res) => {
        callBack(ProdigyUser.transformInKeyValuePair(res.data.data));
        Http.loader(false);
      },
      error: (error) => {
        callBack([]);
        Http.loader(false);
      },
    });
  }

  static getUsers(setUsers) {
    const request = http.get(Http.apis.getUsersForProdigy);
    Http.loader(true);

    request.call({
      next: (res) => {
        setUsers(res.data.data);
        Http.loader(false);
      },
      error: () => {
        setUsers([]);
        Http.loader(false);
      },
    });
  }

  static getUserDetailsByEmail(value, setUsersDetails) {
    const request = http.post(Http.apis.getUserDetailsByEmail);
    request.setBody({ email: value });
    Http.loader(true);

    request.call({
      next: (res) => {
        console.log(res.data.data)
        setUsersDetails(res.data.data)
        Http.loader(false);
      },
      error: (error) => {
        setUsersDetails("");
        Http.loader(false);
      },
    });
  }

  static transformInKeyValuePair(data) {
    return data.map((el) => ({
      label: `${el.name}/${el.PAN}/${el.userEmail}`,
      value: el.userEmail,
    }));
  }
}
