import React, { useState } from "react";
import LoginAPI from "../../api/services/LoginApi";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
// import video from "../../../src/assets/images/"

function Login_Field({ loading, setLoading }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const validate = () => {
    let tempErrors = {};
    let isValid = true;

    if (!email) {
      tempErrors.email = "*Email is required";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      tempErrors.email = "*Invalid email format";
      isValid = false;
    }

    if (!password) {
      tempErrors.password = "*Password is required";
      isValid = false;
    } else if (password.length < 4) {
      tempErrors.password = "*Password must be at least 6 characters long";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    const apiData = {
      loginType: "admin",
      user_name: email,
      password: password,
    };
    try {
      const responseData = await LoginAPI.signInAPI(apiData);
      if (responseData.apiStatus.code === "200") {
        const userDetail = responseData.responseData.userDetail;

        localStorage.setItem("userToken", responseData.responseData.token);
        localStorage.setItem("userRole", userDetail.roles.roleName);
        localStorage.setItem("userEmail", email);

        localStorage.setItem(
          "userAccess",
          JSON.stringify(userDetail.accessibility_details || [])
        );
        localStorage.setItem(
          "userName",
          responseData.responseData.userDetail.userName
        );
        toast.success(responseData.apiStatus.message);
        navigate("/dashboard");
      } else {
        toast.error(responseData.apiStatus.message);
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      console.error("Error during login:", error);
      toast.error("An error occurred during login.");
    }
  };

  return (
    <>
      <form
        id="formAuthentication"
        className="mb-3"
        action="index.html"
        method="POST"
        onSubmit={handleAdminLogin}
      >
        <div className="mb-3 text-start position-form">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            type="text"
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            id="email"
            name="email-username"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoFocus
          />
          {errors.email && (
            <div className="invalid-feedback">{errors.email}</div>
          )}
        </div>



        <div className="mb-3 form-password-toggle position-form">
          <div className="d-flex justify-content-between">
            <label className="form-label" htmlFor="password">
              Password
            </label>
          </div>
          <div className="input-group input-group-merge">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              name="password"
              placeholder="············"
              aria-describedby="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span className="input-group-text cursor-pointer">
              <i
                className={`bx ${showPassword ? "bx-show" : "bx-hide"}`}
                id="togglePassword"
                onClick={togglePasswordVisibility}
              ></i>
            </span>
            {errors.password && (
              <div className="invalid-feedback text-start">
                {errors.password}
              </div>
            )}
          </div>
        </div>

        <div className="mb-3">
          <button className="btn btn-primary d-grid w-100" type="submit">
            Log in
          </button>
        </div>
      </form>
    </>
  );
}

export default Login_Field;
