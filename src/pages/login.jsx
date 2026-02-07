import { useState } from "react";
import { Link } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";
import logo from "../assets/img/logo/logo-bfc.png";
import { useAuth } from "../revise-auth/AuthContent";
import { http, Http } from "../http"
import toast from "react-hot-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { loginSuccess } = useAuth();
  const [error, setError] = useState(null);

  const login = (e) => {
    e.preventDefault();
    try {
      const request = http.post(Http.apis.loginUser);

      request.setBody({ email, password });
      Http.loader(true)
      request.call({
        next: (res) => {
          try {
            const data = res.data.data.userData;
            loginSuccess({
              user: {
                name: data.name,
                rmid: data.rmid,
                role: data.userrole,
                token: data.token
              }
            });
            Http.loader(false)
          } catch (err) {
            Http.loader(false)
            console.log(err);
          }
        },
        error: (err) => {
          Http.loader(false)
          toast.error(err?.response?.data?.msg || "Login failed")
        }
      })

      // expected shape: { data: { accessToken, user } }

    } catch (err) {
      setError(err.message || "Login failed");
    }
  }

  return (
    <>
      <style>
        {`
  body {
  min-height: 100vh;
  display: grid;
  place-items: center;
  background-color: #e2e8f0;
  }
  p {
  font-size: 14px;
  color: #6b7280;
  }
  .signup-form {
  width: 480px;
  padding: 32px;
  border-radius: 8px;
  background-color: #ffffff;
  box-shadow: 2px 4px 8px #6b728040;
  text-align: center;
  }
  .header {
  margin-bottom: 48px;
  }
  .header h1 {
  font-weight: bolder;
  font-size: 28px;
  color: #6366f1;
  }
  .input {
  position: relative;
  margin-bottom: 24px;
  }
  .input input {
  width: 100%;
  border: none;
  padding: 8px 40px;
  border-radius: 4px;
  background-color: #f3f4f6;
  color: #1f2937;
  font-size: 16px;
  }
  .input input::placeholder {
  color: #6b7280;
  }
  .input i {
  top: 50%;
  width: 36px;
  position: absolute;
  transform: translateY(-50%);
  color: #6b7280;
  font-size: 16px;
  }
  .signup-btn {
  width: 100%;
  display: block;
  color: #fff;
  border-radius: 4px ;
  font-weight: 600;
  }
  .signup-btn:active {
  background-color: #4f46e5;
  transition: all 0.3s ease;
  }
  a {
  color: #6366f1;
  text-decoration: none;
  }
  .logo {
  width: 100%;
  }
  `}
      </style>
      <div className="signup-form">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div
                className="logo d-flex align-items-center text-decoration-none justify-content-center mb-5"
              >
                <div className="logo-pt">
                  <img src={logo} alt="" />
                </div>
                <span className="d-none d-lg-block">WMS</span>
              </div>
            </div>
          </div>
          <form onSubmit={login}>
            <div className="input">
              <i>
                <FaEnvelope />
              </i>
              <input
                type="text"
                placeholder="user id"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="input">
              <i>
                <FaLock />
              </i>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="col-12">
              <button
                disabled={!email || (password.length < 5)}
                className="btn btn-primary"
                type="submit"
              >
                LOG IN
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};
export default Login;
