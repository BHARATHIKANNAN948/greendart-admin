import React, { useState } from "react";
import "../../assets/css/Login/page-auth.css";
import "../../assets/css/Login/perfect-scrollbar.css";
import "../../assets/css/Login/core.css";
import "../../assets/css/Login/theme-default.css";
import "../../assets/css/Login/demo.css";
import "../../assets/css/Dash/apex-charts.css";
import "../../assets/fonts/boxicons.css";
import brand_logo from "../../assets/images/brand_logo.png";
import { Link, useLocation } from "react-router-dom";

import "./index.css";

function Sidebar() {
  const email = localStorage.getItem("userEmail");
  const role = localStorage.getItem("userRole");

  const userAccess =
    JSON.parse(localStorage.getItem("userAccess")) || [];

  // STEP 1: super admin check
  const isSuperAdmin = email === "superadmin@gmail.com";

  // STEP 2: accessibility check
  const hasAccess = (menu) =>
    userAccess.some(
      (item) => item.accessibility.toLowerCase() === menu.toLowerCase()
    );

  // FINAL permission logic
  const canShowMenu = (menu) =>
    isSuperAdmin || role === "superadmin" || hasAccess(menu);

  const location = useLocation();
  const [activeItem, setActiveItem] = useState(location.pathname);
  const isNewsActive = ["/galleryimage-form"].includes(location.pathname);
  const isNewsActive1 = ["/galleryvideo-form"].includes(location.pathname);
  const isNewsActive2 = ["/gallerymedia-form"].includes(location.pathname);

  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (menuName) => {
    setOpenMenus((prev) => ({
      ...prev,
      [menuName]: !prev[menuName],
    }));
  };

  const isPathActive = (paths) => {
    return paths.includes(location.pathname);
  };

  return (
    <>
      <aside
        id="layout-menu"
        className="layout-menu menu-vertical menu bg-menu-theme h-100"
      >
        <div className="app-brand demo mb-3">
          <Link to={"/dashboard"} className="app-brand-link">
            <img src={brand_logo} alt="Brand Logo" width="200" />
          </Link>

          <a
            href="javascript:void(0);"
            className="layout-menu-toggle menu-link text-large ms-auto d-block d-xl-none"
          >
            <i className="bx bx-chevron-left bx-sm align-middle" style={{ color: "black" }}></i>
          </a>
        </div>

        <div className="menu-inner-shadow"></div>

        <ul className="menu-inner py-1">
          {/* Dashboard */}
          <li
            className={`menu-item mt-2 ${location.pathname === "/dashboard" ? "active" : ""
              }`}
          >
            <Link to="/dashboard" className="menu-link">
              <i className="menu-icon tf-icons bx bx-home-circle"></i>
              <div>Dashboard</div>
            </Link>
          </li>


          {canShowMenu("Home") && (
            <li
              className={`menu-item mt-2 ${location.pathname.startsWith("/home") ? "active" : ""
                }`}
            >
              <Link to="/home/bannerList" className="menu-link">
                <i className="menu-icon tf-icons bx bx-image"></i>
                <div>Home Banner</div>
              </Link>
            </li>
          )}


          {canShowMenu("Gallery") && (
            <li
              className={`menu-item mt-2 ${location.pathname.startsWith("/gallery") ? "active" : ""
                }`}
            >
              <Link to="/gallery-list" className="menu-link">
                <i className="menu-icon tf-icons bx bx-collection"></i>
                <div>Gallery</div>
              </Link>
            </li>
          )}


          {canShowMenu("Project") && (
            <li
              className={`menu-item mt-2 ${location.pathname.startsWith("/project") ? "active" : ""
                }`}
            >
              <Link to="/project-list" className="menu-link">
                <i className="menu-icon tf-icons bx bx-briefcase"></i>
                <div>Project</div>
              </Link>
            </li>
          )}


          {canShowMenu("Teams") && (
            <li
              className={`menu-item mt-2 ${location.pathname.startsWith("/teams") ? "active" : ""
                }`}
            >
              <Link to="/teams-list" className="menu-link">
                <i className="menu-icon tf-icons bx bx-group"></i>
                <div>Teams</div>
              </Link>
            </li>
          )}


          {canShowMenu("User") && (
            <li
              className={`menu-item mt-2 ${location.pathname.startsWith("/user") ? "active" : ""
                }`}
            >
              <Link to="/user-list" className="menu-link">
                <i className="menu-icon tf-icons bx bx-user-plus"></i>
                <div>User</div>
              </Link>
            </li>
          )}


          {canShowMenu("Contact_Us") && (
            <li
              className={`menu-item mt-2 ${location.pathname.startsWith("/contact") ? "active" : ""
                }`}
            >
              <Link to="/contact-list" className="menu-link">
                <i className="menu-icon tf-icons bx bx-phone"></i>
                <div>Contact Us</div>
              </Link>
            </li>
          )}

        </ul>
      </aside>
    </>
  );
}

export default Sidebar;
