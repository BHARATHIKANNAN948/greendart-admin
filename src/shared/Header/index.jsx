// import Profile_img from "../../assets/images/J.Selvakumar - CEO.jpg";
import Profile_img from "../../assets/images/admin-client-img.jpg";
import brand_logo from "../../assets/images/brand_logo.png";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import LoginAPI from "../../api/services/AdminLogin/adminlogin";
import { toast } from "react-toastify";
import { Offcanvas } from "react-bootstrap";
import React, { useState } from "react";

function Navbar() {
  let UserName = localStorage.getItem("userName");

  //  Log-out,

  const navigate = useNavigate();

  const AdminLogout = async () => {
    try {
      const responseData = await LoginAPI.signOutAPI();
      console.log("Api response", responseData);

      if (responseData.apiStatus.code === "200") {
        toast.success(responseData.apiStatus.message);
        navigate("/");
        localStorage.clear();
      } else {
        toast.error(`Logout failed: ${responseData.apiStatus.message}`);
      }
    } catch (error) {
      console.error("Error during API call:", error);
      toast.error("An error occurred during the logout process.");
    }
  };

  const location = useLocation();

  const isActive = (path) =>
    location.pathname.startsWith(path) ? "active" : "";
  const [showOffcanvas, setShowOffcanvas] = useState(false);

  const handleShow = () => setShowOffcanvas(true);
  const handleClose = () => setShowOffcanvas(false);


  return (
    <>
      <nav
        class="layout-navbar container-xxl navbar navbar-expand-xl navbar-detached align-items-center bg-navbar-theme"
        id="layout-navbar"
      >
        <div class="layout-menu-toggle navbar-nav align-items-xl-center me-3 me-xl-0 d-xl-none">
          <button
            className="nav-item nav-link px-0 me-xl-4 btn"
            onClick={handleShow}
          >
            <i className="bx bx-menu bx-sm"></i>
          </button>
        </div>

        <div
          class="navbar-nav-right d-flex align-items-center"
          id="navbar-collapse"
        >

          <ul class="navbar-nav flex-row align-items-center ms-auto">
            <li class="nav-item navbar-dropdown dropdown-user dropdown px-1">
              <a>
                <div class="avatar avatar-online ">
                  <img
                    style={{ objectFit: "cover" }}
                    src={Profile_img}
                    alt
                    class="w-100 h-100 rounded-circle border"
                  />
                </div>
              </a>
            </li>
            <li className="nav-item dropdown">
              {/* <h6 className="mt-3 dropdown-toggle">{UserName}</h6> */}
              <a
                className="nav-link"
                href="javascript:void(0);"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <h6 className="mb-0 dropdown-toggle">{UserName}</h6>
              </a>
              <ul class="dropdown-menu dropdown-menu-end">
                <li>
                  <a class="dropdown-item" href="#">
                    <div class="d-flex">
                      <div class="flex-shrink-0 me-3">
                        <div class="avatar avatar-online">
                          <img src={Profile_img} alt class="rounded-circle border" />
                        </div>
                      </div>
                      <div class="flex-grow-1">
                        <span class="fw-semibold d-block">{UserName}</span>
                        <small class="text-muted">Admin</small>
                      </div>
                    </div>
                  </a>
                </li>
                <li>
                  <div class="dropdown-divider"></div>
                </li>
                <li className="cursor-pointer">
                  <a
                    class="dropdown-item"
                    data-bs-toggle="modal"
                    data-bs-target="#logout"
                  >
                    <i class="bx bx-log-out me-2"></i>

                    <span class="align-middle">Log Out</span>
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </nav>
      <div
        class="modal fade"
        id="logout"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
        tabindex="-1"
        aria-labelledby="staticBackdropLabel"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h1 class="modal-title fs-5" id="staticBackdropLabel">
                {/* Delete List */}
              </h1>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body text-center">
              <h4>Are You Sure</h4> <br />
              <h6 className="mt-n4">You want to Log-out the Account?</h6>
            </div>
            <div class="modal-footer d-flex justify-content-center">
              <button
                type="button"
                class="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                No
              </button>

              <button
                type="button"
                class="btn btn-primary"
                onClick={AdminLogout}
                data-bs-dismiss="modal"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      </div>

      <Offcanvas
        show={showOffcanvas}
        onHide={handleClose}
        placement="start"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>   <img src={brand_logo} height="90" alt="logo" /></Offcanvas.Title>
        </Offcanvas.Header>

        <Offcanvas.Body>
          <ul className="menu-inner offcanvas-menu">
            <li className="offcanvas-menu-item">
              <NavLink
                to="/dashboard"
                onClick={handleClose}
                className={({ isActive }) =>
                  isActive ? "offcanvas-menu-link active" : "offcanvas-menu-link"
                }
              >
                Dashboard
              </NavLink>
            </li>

            <li className="offcanvas-menu-item">
              <NavLink
                to="/home/bannerList"
                onClick={handleClose}
                className={({ isActive }) =>
                  isActive ? "offcanvas-menu-link active" : "offcanvas-menu-link"
                }
              >
                Home Banner
              </NavLink>
            </li>

            <li className="offcanvas-menu-item">
              <NavLink
                to="/gallery-list"
                onClick={handleClose}
                className={({ isActive }) =>
                  isActive ? "offcanvas-menu-link active" : "offcanvas-menu-link"
                }
              >
                Gallery
              </NavLink>
            </li>

            <li className="offcanvas-menu-item">
              <NavLink
                to="/project-list"
                onClick={handleClose}
                className={({ isActive }) =>
                  isActive ? "offcanvas-menu-link active" : "offcanvas-menu-link"
                }
              >
                Project
              </NavLink>
            </li>

            <li className="offcanvas-menu-item">
              <NavLink
                to="/teams-list"
                onClick={handleClose}
                className={({ isActive }) =>
                  isActive ? "offcanvas-menu-link active" : "offcanvas-menu-link"
                }
              >
                Teams
              </NavLink>
            </li>

            <li className="offcanvas-menu-item">
              <NavLink
                to="/user-list"
                onClick={handleClose}
                className={({ isActive }) =>
                  isActive ? "offcanvas-menu-link active" : "offcanvas-menu-link"
                }
              >
                User
              </NavLink>
            </li>

            <li className="offcanvas-menu-item">
              <NavLink
                to="/contact-list"
                onClick={handleClose}
                className={({ isActive }) =>
                  isActive ? "offcanvas-menu-link active" : "offcanvas-menu-link"
                }
              >
                Contact Us
              </NavLink>
            </li>
          </ul>

        </Offcanvas.Body>
      </Offcanvas>

    </>
  );
}

export default Navbar;
