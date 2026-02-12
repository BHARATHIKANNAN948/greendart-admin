import React, { useState } from "react";
import "../../assets/css/Login/page-auth.css";
import "../../assets/css/Login/perfect-scrollbar.css";
import "../../assets/css/Login/core.css";
import "../../assets/css/Login/theme-default.css";
import "../../assets/css/Login/demo.css";
import brand_logo from "../../assets/images/brand_logo.png";
import Login_Field from "../../components/Forms/loginForm";
import { Helmet } from "react-helmet";

function Login() {
  const [loading, setLoading] = useState(false);

  return (
    <>
      <Helmet>
        <title>Login | GreenDart Builders</title>
      </Helmet>
      <div className="login-bg-img">
        <div className="authentication-wrapper authentication-basic container-p-y">
          <div className="authentication-inner">
            <div className="card position-relative">
              {/* 🔥 Loader Overlay */}
              {loading && (
                <div className="card-loader-overlay">
                  <div id="wifi-loader">
                    <svg class="circle-outer" viewBox="0 0 86 86">
                      <circle class="back" cx="43" cy="43" r="40"></circle>
                      <circle class="front" cx="43" cy="43" r="40"></circle>
                      <circle class="new" cx="43" cy="43" r="40"></circle>
                    </svg>
                    <svg class="circle-middle" viewBox="0 0 60 60">
                      <circle class="back" cx="30" cy="30" r="27"></circle>
                      <circle class="front" cx="30" cy="30" r="27"></circle>
                    </svg>
                    <svg class="circle-inner" viewBox="0 0 34 34">
                      <circle class="back" cx="17" cy="17" r="14"></circle>
                      <circle class="front" cx="17" cy="17" r="14"></circle>
                    </svg>
                  </div>
                </div>
              )}

              {/* Card Content */}
              <div className={`card-body ${loading ? "blur-content" : ""}`}>
                <div className="app-brand justify-content-center mb-0">
                  <img src={brand_logo} alt="" width="200" />
                </div>

                <h4 className="mb-2">Welcome to Greendart!</h4>
                <p className="mb-4">
                  Greendart helps you manage content smarter and faster. Sign in
                  to take control of your digital workspace.
                </p>

                <Login_Field loading={loading} setLoading={setLoading} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>

  );
}

export default Login;
