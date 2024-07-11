import { Interceptors } from "./http";

Interceptors.addRequestInterceptor((req) => {
  const user = JSON.parse(localStorage.getItem("wms_user"));
  if (user) {
    req.headers["token"] = user.token;
  }
  return req;
});
