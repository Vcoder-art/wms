import toast from "react-hot-toast";
import { CustomValidators } from "../custom_validators/validators";
import { http, Http } from "../http";

export class RMCreator {
  constructor(name, mobile, email) {
    this.name = name;
    this.mobile = mobile;
    this.email = email;
  }

  createRM() {
    if (this.validate()) {
      const request = http.post(Http.apis.createrm);
      request.setBody({
        rm: this.name,
        mobile: this.mobile,
        email: this.email,
      });

      Http.loader(true);

      request.call({
        next: (res) => {
          Http.loader(false);
          toast.success("RM saved Successfully.");
        },
        error: ({
          response: {
            data: { msg },
          },
        }) => {
          Http.loader(false);
          toast.error(msg);
        },
      });
    }
  }

  validate() {
    if (!this.name) {
      toast.error("Name is mandatory!");
      return false;
    }

    if (this.mobile) {
      if (!CustomValidators.isMobileNo(this.mobile)) {
        toast.error("Mobile no is invalid!");
        this.valid = false;
        return false;
      }
    }

    if (this.email) {
      if (!CustomValidators.isEmail(this.email)) {
        toast.error("Email  is invalid!");
        this.valid = false;
        return false;
      }
    }

    return true;
  }

  static getRmUsers(callBack) {
    const request = http.get(Http.apis.rmUsers);
    Http.loader(true);
    request.call({
      next: (res) => {
        console.log(res.data.list);
        callBack(res.data.list);
        Http.loader(false);
      },
      error: (error) => {
        callBack([]);
        Http.loader(false);
      },
    });
  }

  editRM = ({ id, rmid }, setRmList, clearEditMode) => {

    if (this.validate()) {
      const request = http.post(Http.apis.editrm);
      request.setBody({
        rm: this.name,
        mobile: this.mobile,
        email: this.email,
        _id: id,
        rmid,
      });

      Http.loader(true);

      request.call({
        next: (res) => {
          Http.loader(false);
          toast.success("RM updated Successfully.");
          clearEditMode();
          RMCreator.getRmUsers(setRmList);
        },
        error: ({
          response: {
            data: { msg },
          },
        }) => {
          Http.loader(false);
          toast.error(msg);
        },
      });
    }
  };
}
