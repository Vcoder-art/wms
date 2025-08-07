import toast from "react-hot-toast";
import { CustomValidators } from "../custom_validators/validators";
import { http, Http } from "../http";

export class RMCreator {
  constructor(name, mobile, email, password) {
    this.name = name;
    this.mobile = mobile;
    this.email = email;
    this.password = password;
  }

  createRM(setRmList) {
    if (this.validate()) {
      const request = http.post(Http.apis.createrm);
      request.setBody({
        rm: this.name,
        mobile: this.mobile,
        email: this.email,
        password: this.password,
      });

      Http.loader(true);

      request.call({
        next: (res) => {
          // Http.loader(false);
          RMCreator.getRmUsers(setRmList);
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
    if (!this.name.trim()) {
      toast.error("Name is mandatory!");
      return false;
    }

    if (this.mobile) {
      if (!CustomValidators.isMobileNo(this.mobile)) {
        toast.error("Mobile no is invalid!");
        return false;
      }
    }

    if (this.email) {
      if (!CustomValidators.isEmail(this.email)) {
        toast.error("Email  is invalid!");
        return false;
      }
    }

    if (!this.password.trim()) {
      toast.error("Password is mandatory!");
      return false;
    }

    return true;
  }

  static getRmUsers(callBack) {
    const request = http.get(Http.apis.rmUsers);
    Http.loader(true);
    request.call({
      next: (res) => {
        // console.log(res.data.list);
        callBack(res.data.data.list);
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
        password: this.password,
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

  static deleteRm(_id, setRmList) {
    const request = http.post(Http.apis.deleteRm);
    request.setBody({ _id });
    Http.loader(true);

    request.call({
      next: (res) => {
        RMCreator.getRmUsers(setRmList);
        toast.success("RM Deletion successfully.");
      },
      error: (error) => {
        Http.loader(false);
        toast.error(error.response.data.msg);
      },
    });
  }
}
