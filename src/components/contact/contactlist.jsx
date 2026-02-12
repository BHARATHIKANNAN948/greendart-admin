import React, { useEffect, useState } from "react";
import { Table, Spinner, OverlayTrigger, Tooltip } from "react-bootstrap";
import "../listcss/list.css";

// import BASE_URL from "../../../components/api/base_url";
// import END_POINT from "../../../components/api/end_point";
import { toast } from "react-toastify";
import DashboardLayout from "../../layouts/DashboardLayout";
import Navbar from "../../shared/Header";
import Footer from "../../shared/Footer";
import LoginAPI from "../../api/services/LoginApi";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  IconEye,
  IconEdit,
  IconTrash,
  IconChevronRight,
  IconChevronLeft,
} from "@tabler/icons-react";
import DasherTippy from "../Common/dashertippy";
import { Button } from "react-bootstrap";
import { Helmet } from "react-helmet";

const Contactlist = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const navigate = useNavigate();

  const [expanded, setExpanded] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const itemsPerPage = 10;

  // ------------------------------
  // Fetch Contact List (POST + body)
  // ------------------------------

  const listContacts = async (pageIndex = 0) => {
    const apiData = {
      pageIndex: pageIndex,
      dataLength: itemsPerPage,
    };

    try {
      const res = await LoginAPI.contactList(apiData);

      // const json = await res.json();

      if (res.apiStatus.code === "200") {
        setData(res.responseData.ContantList);
        setTotalItems(res.responseData.totalRecordCount);
      } else {
        toast.error(res.apiStatus.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    listContacts(currentPage - 1);
  }, [currentPage]);

  const handleDelete = (id) => {
    setDeleteId(id);
    setDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      const res = await LoginAPI.contactDelete(deleteId);

      if (res.apiStatus.code === "200") {
        toast.success(res.apiStatus.message);
        setDeleteModal(false);
        listContacts();
      } else {
        toast.error("Delete failed");
      }
    } catch {
      toast.error("Something went wrong!");
    }
  };

  const handleCancelDelete = () => {
    setDeleteId(null);
  };

  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const showPagination = totalItems > itemsPerPage;

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setExpanded(null);
  };

  //   // ------------------------------
  //   // Update Status Toggle
  //   // ------------------------------
  //   const updateStatus = async (id, status) => {
  //     try {
  //       const res = await LoginAPI.contactStatus(id, { active_status: status });

  // const json = await res.json();

  //       if (json.status) {
  //         toast.success("Status updated");
  //         fetchContacts();
  //       } else {
  //         toast.error("Failed to update");
  //       }
  //     } catch (error) {
  //       console.error("Error updating status:", error);
  //       toast.error("Error updating status");
  //     }
  //   };

  //   useEffect(() => {
  //     fetchContacts();
  //   }, []);

  return (
    <>
      <Helmet>
        <title>Contact Us | GreenDart Builders</title>
      </Helmet>
      <div class="layout-wrapper layout-content-navbar">
        <div class="layout-container">
          <DashboardLayout />
          <div className="layout-page">
            <Navbar />

            <div className="content-wrapper">
              <div className="container-xxl flex-grow-1 container-p-y text-start">
                <nav>
                  <ol class="breadcrumb">
                    <li class="breadcrumb-item">
                      <Link to={"/dashboard"}>Dashboard</Link>
                    </li>
                    <li class="breadcrumb-item active">
                      <a href="#">Contact Us</a>
                    </li>
                  </ol>
                </nav>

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
                    <Table
                      striped
                      className="table-custom table-borderless"
                      hover
                      responsive
                    >
                      <thead>
                        <tr>
                          <th className="fw-bold text-center">S.No</th>
                          <th className="fw-bold text-center">Name</th>
                          <th className="fw-bold text-center">Email</th>
                          <th className="fw-bold text-center">Phone Number</th>
                          <th className="fw-bold text-center">Message</th>
                          {/* <th>Status</th> */}
                          <th className="fw-bold text-center">Actions</th>
                        </tr>
                      </thead>

                      <tbody>
                        {data.map((item, index) => (
                          <tr key={item.id}>
                            <td className="text-center">{index + 1}</td>
                            <td className="text-center">{item.Name}</td>
                            <td className="text-center">{item.Email}</td>
                            <td className="text-center">{item.Phone}</td>
                            <td className="text-center">{item.Message}</td>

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
                                    navigate(`/contact/view/${item.id}`)
                                  }
                                >
                                  <IconEye size={20} />
                                </Button>
                              </OverlayTrigger>

                              {/* <DasherTippy content="Edit">
                                  <Button
                                    variant="ghost btn-icon"
                                    size="sm"
                                    className="rounded-circle"
                                    onClick={() => (navigate(`//edit/${item.id}`))}
                                  >
                                    <IconEdit size={16} />
                                  </Button>
                                </DasherTippy> */}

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
                                  data-bs-target="#contactDeleteModal"
                                  onClick={() => handleDelete(item.id)}
                                >
                                  <IconTrash size={20} />
                                </Button>
                              </OverlayTrigger>
                            </td>

                            {/* <td>
                              <label className="switch">
                                <input
                                  className="ch"
                                  type="checkbox"
                                  checked={item.active_status === "1"}
                                //   onChange={(e) =>
                                //     updateStatus(item.id, e.target.checked ? 1 : 0)
                                //   }
                                />
                                <span className="slider"></span>
                              </label>
                            </td> */}
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  )}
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
                              onClick={() => handlePageChange(currentPage - 1)}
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
                              onClick={() => handlePageChange(currentPage + 1)}
                              disabled={currentPage === totalPages}
                            >
                              <IconChevronRight size={16} />
                            </button>
                          </li>
                        </ul>
                      </nav>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <Footer />
          </div>
        </div>
      </div>
      {/* Delete Confirmation Modal */}
      <div
        className="modal fade"
        id="contactDeleteModal"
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
              <h6 className="mt-n4">You want to delete ?</h6>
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

export default Contactlist;
