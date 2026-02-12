import React, { useEffect, useState } from "react";
import { Table, Button, OverlayTrigger, Tooltip } from "react-bootstrap";
import DasherTippy from "../Common/dashertippy";
import "../listcss/list.css";
import { toast } from "react-toastify";
import {
  IconEdit,
  IconEye,
  IconTrash,
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";
import DashboardLayout from "../../layouts/DashboardLayout";
import Navbar from "../../shared/Header";
import Footer from "../../shared/Footer";
import { Link, useNavigate } from "react-router-dom";
import LoginAPI from "../../api/services/LoginApi";
import { baseURL } from "../../api/api";
import { Helmet } from "react-helmet";

const Gallerylist = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const [deleteModal, setDeleteModal] = useState(false);
  const [expanded, setExpanded] = useState(null);

  // Status toggle modal states
  const [statusToggleId, setStatusToggleId] = useState(null);
  const [currentStatus, setCurrentStatus] = useState(null); // Track current status

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const itemsPerPage = 10;

  const navigate = useNavigate();

  const fetchList = async (pageIndex = 1) => {
    const apiData = {
      pageIndex: pageIndex,
      dataLength: itemsPerPage,
    };

    try {
      const res = await LoginAPI.galleryList(apiData);

      if (res.apiStatus.code === "200") {
        setData(res.result.galleryInfo);
        setTotalItems(res.result.totalRecordCount);
      } else {
        toast.error("Failed to fetch list");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchList(currentPage);
  }, [currentPage]);

  const handleDelete = (id) => {
    setDeleteId(id);
    setDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      const res = await LoginAPI.galleryDelete(deleteId);

      if (res.apiStatus.code === "200") {
        toast.success(res.apiStatus.message);
        setDeleteModal(false);
        setLoading(true);
        fetchList(currentPage);
      } else {
        toast.error("Delete failed");
      }
    } catch {
      toast.error("Something went wrong!");
    }
  };

  const handleStatusToggle = (id, currentActiveStatus) => {
    setStatusToggleId(id);
    setCurrentStatus(currentActiveStatus); // Store the current status
  };

  const confirmStatusToggle = async () => {
    try {
      const res = await LoginAPI.galleryStatus(statusToggleId);

      if (res.apiStatus.code === "200") {
        toast.success(res.apiStatus.message);
        fetchList(currentPage - 1);
      } else {
        toast.error("Status update failed");
      }
    } catch {
      toast.error("Something went wrong!");
    } finally {
      setStatusToggleId(null);
      setCurrentStatus(null);
    }
  };

  const handleCancelStatusToggle = () => {
    setStatusToggleId(null);
    setCurrentStatus(null);
  };

  // Pagination calculations
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const showPagination = totalItems > itemsPerPage;

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setExpanded(null);
  };

  const handleCancelDelete = () => {
    setDeleteId(null);
  };

  return (
    <>
      <Helmet>
        <title>Gallery | GreenDart Builders</title>
      </Helmet>
      <div className="layout-wrapper layout-content-navbar">
        <div className="layout-container">
          <DashboardLayout />
          <div className="layout-page">
            <Navbar />

            <div className="content-wrapper">
              <div className="container-xxl flex-grow-1 container-p-y text-start">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <nav>
                    <ol class="breadcrumb">
                      <li class="breadcrumb-item">
                        <Link to={"/dashboard"}>Dashboard</Link>
                      </li>
                      <li class="breadcrumb-item active">
                        <a href="#">Gallery</a>
                      </li>
                    </ol>
                  </nav>
                  <button
                    className="btn btn-primary"
                    onClick={() => navigate("/gallery-create")}
                  >
                    Add +
                  </button>
                </div>

                <div
                  className="whole-container"
                  style={{ padding: loading ? "0px" : "" }}
                >
                  {loading ? (
                    <div
                      style={{
                        color: "black",
                        width: "100%",
                        height: "100%",
                        backdropFilter: "blur(4px)",
                        backgroundColor: "rgba(255, 255, 255, 0.85)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        textAlign: "center",
                      }}
                    >
                      <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        width={250}
                        height={250}
                      >
                        <source
                          src={require("../../assets/images/animation-loader.webm")}
                          type="video/webm"
                        />
                      </video>

                      <span
                        style={{
                          fontWeight: "700",
                          fontSize: "18px",
                          position: "absolute",
                          bottom: "20px",
                        }}
                      >
                        Loading.....
                      </span>
                    </div>
                  ) : (
                    <>
                      <Table
                        striped
                        className="table-custom table-borderless"
                        hover
                        responsive
                      >
                        <thead>
                          <tr>
                            <th className="fw-bold text-center">S.no</th>
                            <th className="fw-bold text-center">Image</th>
                            <th className="fw-bold text-center">Title</th>
                            <th className="fw-bold text-center">Description</th>
                            <th className="fw-bold text-center">Status</th>
                            <th className="fw-bold text-center">Actions</th>
                          </tr>
                        </thead>

                        <tbody>
                          {data?.length > 0 ? (
                            data.map((item, index) => (
                              <tr key={item.id}>
                                <td className="text-center">
                                  {(currentPage - 1) * itemsPerPage + index + 1}
                                </td>

                                <td className="text-center">
                                  <img
                                    src={`${baseURL}${item.image.path}`}
                                    alt={item.heading}
                                    width={70}
                                    height={50}
                                    style={{
                                      objectFit: "cover",
                                      borderRadius: "6px",
                                    }}
                                  />
                                </td>

                                <td className="text-center">{item.title}</td>

                                <td className="txt-just w-25" key={index}>
                                  <div
                                    style={{
                                      display: "-webkit-box",
                                      WebkitLineClamp:
                                        expanded === index ? "unset" : 1,
                                      WebkitBoxOrient: "vertical",
                                      overflow: "hidden",
                                    }}
                                    dangerouslySetInnerHTML={{
                                      __html: item.description,
                                    }}
                                  />
                                  <span
                                    className="text-primary mt-1 text-end"
                                    onClick={() =>
                                      setExpanded(
                                        expanded === index ? null : index
                                      )
                                    }
                                    style={{
                                      cursor: "pointer",
                                      display: "block",
                                    }}
                                  >
                                    {expanded === index ? "Show less" : "..."}
                                  </span>
                                </td>

                                <td className="text-center">
                                  <label className="switch">
                                    <input
                                      type="checkbox"
                                      checked={item.active_status === "1"}
                                      onChange={() =>
                                        handleStatusToggle(
                                          item.galleryId,
                                          item.active_status
                                        )
                                      }
                                      data-bs-toggle="modal"
                                      data-bs-target="#statusToggleModal"
                                    />

                                    <div className="slider">
                                      <div className="circle">
                                        <svg
                                          className="cross"
                                          xmlSpace="preserve"
                                          style={{
                                            enableBackground: "new 0 0 512 512",
                                          }}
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

                                        <svg
                                          className="checkmark"
                                          xmlSpace="preserve"
                                          style={{
                                            enableBackground: "new 0 0 512 512",
                                          }}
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
                                </td>

                                <td className="text-center">
                                  <OverlayTrigger
                                    placement="top"
                                    overlay={
                                      <Tooltip className="tooltip-view">
                                        View
                                      </Tooltip>
                                    }
                                  >
                                    <Button
                                      variant="ghost btn-icon"
                                      size="sm"
                                      className="rounded-circle table-icon-btn view"
                                      onClick={() =>
                                        navigate(
                                          `/gallery/view/${item.galleryId}`
                                        )
                                      }
                                    >
                                      <IconEye size={20} />
                                    </Button>
                                  </OverlayTrigger>

                                  <OverlayTrigger
                                    placement="top"
                                    overlay={
                                      <Tooltip className="tooltip-update">
                                        Update
                                      </Tooltip>
                                    }
                                  >
                                    <Button
                                      variant="ghost btn-icon"
                                      size="sm"
                                      className="rounded-circle table-icon-btn edit"
                                      onClick={() =>
                                        navigate(
                                          `/gallery/edit/${item.galleryId}`
                                        )
                                      }
                                    >
                                      <IconEdit size={20} />
                                    </Button>
                                  </OverlayTrigger>

                                  <OverlayTrigger
                                    placement="top"
                                    overlay={
                                      <Tooltip className="tooltip-delete">
                                        Delete
                                      </Tooltip>
                                    }
                                  >
                                    <Button
                                      variant="ghost btn-icon"
                                      size="sm"
                                      className="rounded-circle table-icon-btn delete"
                                      data-bs-toggle="modal"
                                      data-bs-target="#galleryDeleteModal"
                                      onClick={() =>
                                        handleDelete(item.galleryId)
                                      }
                                    >
                                      <IconTrash size={20} />
                                    </Button>
                                  </OverlayTrigger>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td colSpan={6} className="text-center">
                                No Data Found
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </Table>

                      {/* Pagination */}
                      {showPagination && (
                        <div className="d-flex justify-content-end align-items-center mt-3 mb-3">
                          <nav>
                            <ul className="pagination mb-0">
                              <li
                                className={`page-item ${
                                  currentPage === 1 ? "disabled" : ""
                                }`}
                              >
                                <button
                                  className="page-link"
                                  onClick={() =>
                                    handlePageChange(currentPage - 1)
                                  }
                                  disabled={currentPage === 1}
                                >
                                  <IconChevronLeft size={16} />
                                </button>
                              </li>

                              {[...Array(totalPages)].map((_, index) => (
                                <li
                                  key={index + 1}
                                  className={`page-item ${
                                    currentPage === index + 1 ? "active" : ""
                                  }`}
                                >
                                  <button
                                    className="page-link"
                                    onClick={() => handlePageChange(index + 1)}
                                  >
                                    {index + 1}
                                  </button>
                                </li>
                              ))}

                              <li
                                className={`page-item ${
                                  currentPage === totalPages ? "disabled" : ""
                                }`}
                              >
                                <button
                                  className="page-link"
                                  onClick={() =>
                                    handlePageChange(currentPage + 1)
                                  }
                                  disabled={currentPage === totalPages}
                                >
                                  <IconChevronRight size={16} />
                                </button>
                              </li>
                            </ul>
                          </nav>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
            <Footer />
          </div>
        </div>
      </div>

      {/* Status Toggle Confirmation Modal */}
      <div
        className="modal fade"
        id="statusToggleModal"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
        tabIndex="-1"
        aria-labelledby="statusToggleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={handleCancelStatusToggle}
              ></button>
            </div>
            <div className="modal-body text-center">
              <h4>Are You Sure</h4> <br />
              <h6 className="mt-n4">
                {currentStatus === 1
                  ? "You want to de-activate the status?"
                  : "You want to activate the status?"}
              </h6>
            </div>
            <div className="modal-footer d-flex justify-content-center">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
                onClick={handleCancelStatusToggle}
              >
                No
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={confirmStatusToggle}
                data-bs-dismiss="modal"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <div
        className="modal fade"
        id="galleryDeleteModal"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
        tabIndex="-1"
        aria-labelledby="staticBackdropLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={handleCancelDelete}
              ></button>
            </div>
            <div className="modal-body text-center">
              <h4>Are You Sure</h4> <br />
              <h6 className="mt-n4">You want to delete the data ?</h6>
            </div>
            <div className="modal-footer d-flex justify-content-center">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
                onClick={handleCancelDelete}
              >
                No
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={confirmDelete}
                data-bs-dismiss="modal"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Gallerylist;
