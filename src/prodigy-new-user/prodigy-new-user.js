import { Http, http } from "../http";

export class ProdigyUser {
  static searchUserViaNameAndEmail(applicant, callBack) {
    const request = http.post(Http.apis.getUserByNameAndEmail);
    request.setBody({ name: applicant });
    Http.loader(true);
    request.call({
      next: (res) => {
        callBack(ProdigyUser.transformInKeyValuePair(res.data.data.userList));
        Http.loader(false);
      },
      error: (error) => {
        callBack([]);
        Http.loader(false);
      },
    });
  }

  static getUsers(setUsers) {
    const request = http.get(Http.apis.prodigyProNewUser);
    Http.loader(true);

    request.call({
      next: (res) => {
        setUsers(
          res.data.data.userList.map((el,i) => {
            el.sno=i+1
            el.kycJSX = el.nomination && el.isVerified ? (
              <span className="text-success">Yes</span>
            ) : (
              <span className="text-danger">No</span>
            );
            return el;
          })
        );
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
        setUsersDetails(res.data.data.userList);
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
