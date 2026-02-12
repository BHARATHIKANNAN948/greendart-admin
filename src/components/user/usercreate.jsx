import React, { useState, useEffect } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import "../createcss/create.css";
import Navbar from "../../shared/Header";
import DashboardLayout from "../../layouts/DashboardLayout";
import Footer from "../../shared/Footer";
import LoginAPI from "../../api/services/LoginApi";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const UserCreate = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [status, setStatus] = useState(true);
  const [loading, setLoading] = useState(false);

  const [accessibilityList, setAccessibilityList] = useState([]);
  const [selectedAccessibility, setSelectedAccessibility] = useState([]);
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  // Check if we're in edit mode
  const isEditMode = !!id;

  // const accessibilityList = [
  //   { id: 1, name: "Home Banner" },
  //   { id: 2, name: "Gallery" },
  //   { id: 3, name: "Project" },
  //   { id: 4, name: "Teams" },
  //   { id: 5, name: "Contact_Us" },
  // ];
  const accessibilityListApi = async () => {
    try {
      const res = await LoginAPI.userAccess();

      if (res.apiStatus.code === "200") {
        setAccessibilityList(res.result.accessibilityList);
        if (!isEditMode) {
          setSelectedAccessibility([]); // 👈 initially empty
        }
      } else {
        toast.error(res.apiStatus.message);
      }
    } catch {
      toast.error("Something went wrong!");
    }
  };

  useEffect(() => {
    accessibilityListApi();
  }, []);

  const handleCheckboxChange = (item) => {
    console.log("Before:", selectedAccessibility);
    setSelectedAccessibility((prev) => {
      const exists = prev.some((acc) => String(acc.id) === String(item.id));
      console.log("Exists:", exists, "Item:", item);
      if (exists) {
        const newState = prev.filter(
          (acc) => String(acc.id) !== String(item.id)
        );
        console.log("After filter:", newState);
        return newState;
      } else {
        const newState = [...prev, item];
        console.log("After add:", newState);
        return newState;
      }
    });
  };

  // Fetch project details if in edit mode
  useEffect(() => {
    if (isEditMode) {
      fetchUserDetails();
    }
  }, [id]);

  const fetchUserDetails = async () => {
    setLoading(true);
    try {
      const res = await LoginAPI.userGet(id);

      if (res.apiStatus.code === "200") {
        setEmail(res.result.emailId);
        setPassword(res.result.password);
        setUsername(res.result.userName);
        setStatus(res.result.active_status === 1);
        setSelectedAccessibility(res.result.accessibility_details);
      } else {
        toast.error("Failed to load project details");
      }
    } catch {
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  // useEffect(() => {
  //   if (accessibilityDetails?.accessibility_ids) {
  //     const ids = JSON.parse(accessibilityDetails.accessibility_ids);

  //     const selectedAccessibility = accessibilityList.filter(item =>
  //       ids.includes(item.id)
  //     );

  //     setAccessibility(selectedAccessibility);
  //   }
  // }, [accessibilityDetails]);

  // ---------------- Submit Form ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    const apiData = {
      userData: {
     ...(isEditMode && { email_id: email }),
        emailId: email,
        password: password,
        userName: username,
        accessibility: JSON.stringify(
          selectedAccessibility.map((item) => Number(item.id))
        ),
        active_status: status ? "1" : "0",
      },
    };

    // Add id for edit mode
    if (isEditMode) {
      apiData.userData.id = Number(id);
    }


    try {
      const response = isEditMode
        ? await LoginAPI.userUpdate(apiData)
        : await LoginAPI.userCreate(apiData);

      if (response.apiStatus.code === "200") {
        toast.success(
          isEditMode ? response.apiStatus.message : response.apiStatus.message
        );
        navigate("/user-list");
      } else {
        toast.error(
          isEditMode ? response.apiStatus.message : response.apiStatus.message
        );
      }
    } catch (err) {
      console.error("Error:", err);
      toast.error("Something went wrong!");
    }
  };

  return (
    <>
      <div className="layout-wrapper layout-content-navbar">
        <div className="layout-container">
          <DashboardLayout />
          <div className="layout-page">
            <Navbar />

            <div className="content-wrapper">
              <div className="container-xxl flex-grow-1 container-p-y text-start">
                <div className="d-flex justify-content-between align-items-center">
                  <nav aria-label="breadcrumb">
                    <ol class="breadcrumb">
                      <li class="breadcrumb-item">
                        <Link to={"/dashboard"}>Dashboard</Link>
                      </li>
                      <li class="breadcrumb-item">
                        <a href="#">User</a>
                      </li>
                      <li class="breadcrumb-item active" aria-current="page">
                        {isEditMode ? "Update" : "Create"}
                      </li>
                    </ol>
                  </nav>
                </div>

                <div className="whole-container">
                  <form onSubmit={handleSubmit}>
                    <div className="row">
                      {/* Heading Input */}
                      <div className="col-md-6 mt-2">
                        <div className="input-container">
                          <label
                            className="label d-block fw-bold mb-2"
                            htmlFor="heading"
                          >
                            Enter Email
                          </label>
                          <input
                            id="heading"
                            className="input-boder-color w-100"
                            type="email"
                            placeholder=" "
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                          />
                          <div className="topline"></div>
                          <div className="underline"></div>
                        </div>
                      </div>

                      <div className="col-md-6 mt-2">
                        <div className="input-container">
                          <label
                            className="label d-block fw-bold mb-2  "
                            htmlFor="heading"
                          >
                            Enter Password
                          </label>
                          <input
                            id="heading"
                            className="input-boder-color w-100"
                            type="text"
                            placeholder=" "
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                          />
                          <div className="topline"></div>
                          <div className="underline"></div>
                        </div>
                      </div>
                    </div>

                    <div className="row mt-3">
                       <div className="col-md-6">
                        <div className="input-container">
                          <label
                            className="label d-block fw-bold mb-2  "
                            htmlFor="heading"
                          >
                            Enter Username
                          </label>
                          <input
                            id="heading"
                            className="input-boder-color w-100"
                            type="text"
                            placeholder=" "
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                          />
                          <div className="topline"></div>
                          <div className="underline"></div>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <label className="label d-block fw-bold">
                          Accessibility
                        </label>

                        {/* WRAPPER */}
                        <div className="position-relative mt-2">
                          {/* SELECT BOX */}
                          <div
                            className="input-boder-color py-2 px-2 d-flex justify-content-between align-items-center"
                            onClick={() => setOpen(!open)}
                            style={{ cursor: "pointer" }}
                          >
                            <span>
                              {selectedAccessibility.length > 0
                                ? selectedAccessibility
                                    .map((item) => item.accessibility)
                                    .join(", ")
                                : "Select Accessibility"}
                            </span>
                            <span className="dropdown-toggle"></span>
                          </div>

                          {/* DROPDOWN */}
                          {open && (
                            <div className="border bg-white rounded-2 mt-1 p-2 position-absolute w-100 start-0 z-3">
                              {accessibilityList.map((item) => (
                                <label className="d-block" key={item.id}>
                                  <input
                                    type="checkbox"
                                    className="me-2"
                                    checked={selectedAccessibility.some(
                                      (acc) =>
                                        String(acc.id) === String(item.id)
                                    )}
                                    onChange={() => handleCheckboxChange(item)}
                                  />
                                  {item.accessibility}
                                </label>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Status */}
                    <div
                      className="d-flex fw-bold"
                      style={{ marginTop: "30px" }}
                    >
                      <label>Status:</label>

                      <label className="switch" style={{ marginLeft: "10px" }}>
                        <input
                          type="checkbox"
                          checked={status}
                          onChange={() => setStatus(!status)}
                        />

                        <div className="slider">
                          <div className="circle">
                            {/* Cross Icon */}
                            <svg
                              className="cross"
                              xmlSpace="preserve"
                              style={{ enableBackground: "new 0 0 512 512" }}
                              viewBox="0 0 365.696 365.696"
                              height="6"
                              width="6"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <g>
                                <path
                                  fill="currentColor"
                                  d="M243.188 182.86 356.32 69.726c12.5-12.5 12.5-32.766 0-45.247L341.238 9.398c-12.504-12.503-32.77-12.503-45.25 0L182.86 122.528 69.727 9.374c-12.5-12.5-32.766-12.5-45.247 0L9.375 24.457c-12.5 12.504-12.5 32.77 0 45.25l113.152 113.152L9.398 295.99c-12.503 12.503-12.503 32.769 0 45.25L24.48 356.32c12.5 12.5 32.766 12.5 45.247 0l113.132-113.132L295.99 356.32c12.503 12.5 32.769 12.5 45.25 0l15.081-15.082c12.5-12.504 12.5-32.77 0-45.25z"
                                />
                              </g>
                            </svg>

                            {/* Checkmark Icon */}
                            <svg
                              className="checkmark"
                              xmlSpace="preserve"
                              style={{ enableBackground: "new 0 0 512 512" }}
                              viewBox="0 0 24 24"
                              height="10"
                              width="10"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <g>
                                <path
                                  fill="currentColor"
                                  d="M9.707 19.121a.997.997 0 0 1-1.414 0l-5.646-5.647a1.5 1.5 0 0 1 0-2.121l.707-.707a1.5 1.5 0 0 1 2.121 0L9 14.171l9.525-9.525a1.5 1.5 0 0 1 2.121 0l.707.707a1.5 1.5 0 0 1 0 2.121z"
                                />
                              </g>
                            </svg>
                          </div>
                        </div>
                      </label>
                      {/* <span className="ms-2">
                        {status ? "Active" : "Inactive"}
                      </span> */}
                    </div>

                    {/* Buttons */}
                    <div className="mt-4 d-flex justify-content-center gap-3">
                      <button
                        type="button"
                        className="btn btn-secondary px-4 "
                        onClick={() => navigate("/user-list")}
                      >
                        Back
                      </button>
                      <button type="submit" className="btn btn-success px-4">
                        {isEditMode ? "Update" : "Submit"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            <Footer />
          </div>
        </div>
      </div>
    </>
  );
};

export default UserCreate;
