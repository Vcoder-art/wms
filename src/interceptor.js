import { Interceptors } from "./http";
import { Auth, AuthSetter } from "./auth";

Interceptors.addRequestInterceptor((req) => {
  const user = JSON.parse(localStorage.getItem("wms_user"));
  if (user) {
    req.headers["token"] = user.token;
  }
  return req;
});


Interceptors.addResponseInterceptor(
  (res) => {
    return res;
  },
  (error) => {
    if (error && error.response && error.response.status === 401) {
      AuthSetter.logout();
    }
    return Promise.reject(error);
  }
);
