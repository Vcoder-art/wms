import { Interceptors } from "./http";

Interceptors.addRequestInterceptor((req) => {
  const result = JSON.parse(localStorage.getItem("wms_auth_session"));
  if (result && result.user) {
    req.headers["Authorization"] = result.user.token;
  }
  return req;
});


