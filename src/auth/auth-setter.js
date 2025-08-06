import toast from "react-hot-toast";
import { Http, http } from "../http";
import { Routing } from "../utils/routing";
import { Auth } from "./auth";
import WelcomeVoice from "../assets/music/welcome-to-wms.mp3";

export class AuthSetter {
  static login(email, password) {
    const request = http.post(Http.apis.loginUser);
    request.setBody({ email, password });
    Http.loader(true);
    request.call({
      next: (res) => {
        const user = res.data.data.userData;
        Auth.user = new Auth(user.token, user.name, user.userrole, user.rmid);
        localStorage.setItem("wms_user", JSON.stringify(user));
        Http.loader(false);
        Routing.navigate("/");
        const voice = new Audio(WelcomeVoice);
        voice.play();
      },
      error: (error) => {
        toast.error("Failed to login!");
        Http.loader(false);
      },
    });
  }

  static logout() {
    Auth.user = null;
    localStorage.removeItem("wms_user");
    Routing.navigate("/login");
  }

  static refreshUser = (callBack) => {
    const user = JSON.parse(localStorage.getItem("wms_user"));
    if (user) {
      Auth.user = new Auth(user.token, user.name, user.userrole,user.rmid);
      callBack(true);
    }
  };
}
