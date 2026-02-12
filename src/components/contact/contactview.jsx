import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Button } from "react-bootstrap";
import { toast } from "react-toastify";
import DashboardLayout from "../../layouts/DashboardLayout";
import Navbar from "../../shared/Header";
import Footer from "../../shared/Footer";
import LoginAPI from "../../api/services/LoginApi";
import { baseURL } from "../../api/api";

function ContactView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [viewData, setViewData] = useState(null);
  const [loading, setLoading] = useState(true);

  //   const [name, setName] = useState("");
  //   const [email, setEmail] = useState("");
  //   const [phone, setPhone] = useState("");
  //   const [message, setMessage] = useState("");

  useEffect(() => {
    fetchContactDetails();
  }, [id]);

  const fetchContactDetails = async () => {
    try {
      const res = await LoginAPI.contactGet(id);

      if (res.apiStatus.code === "200") {
        setViewData(res.responseData.ContactView);
      } else {
        toast.error("Failed to load details");
      }
    } catch {
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="layout-wrapper layout-content-navbar">
      <div className="layout-container">
        <DashboardLayout />
        <div className="layout-page">
          <Navbar />

          <div className="content-wrapper">
            <div className="container-xxl flex-grow-1 container-p-y text-start">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <nav aria-label="breadcrumb">
                  <ol class="breadcrumb">
                    <li class="breadcrumb-item">
                      <Link to={"/dashboard"}>Dashboard</Link>
                    </li>
                    <li class="breadcrumb-item">
                      <a href="#">Contact Us</a>
                    </li>
                    <li class="breadcrumb-item active" aria-current="page">
                      View
                    </li>
                  </ol>
                </nav>{" "}
              </div>

              <div className="card">
                <div className="card-body">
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
                  ) : viewData ? (
                    <>
                      <h5 className="mb-3">
                        <strong>Name:</strong> <span>{viewData.Name}</span>
                      </h5>

                      <h5>
                        <strong>Email:</strong> <span>{viewData.Email}</span>
                      </h5>

                      <h5>
                        <strong>Phone:</strong> <span>{viewData.Phone}</span>
                      </h5>

                      <h5>
                        <strong>Message:</strong>
                        <span>{viewData.Message}</span>
                      </h5>
                    </>
                  ) : (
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
                        No Data Found
                      </span>
                    </div>
                  )}
                  <div className="d-flex justify-content-center">
                    <Button
                      variant="secondary"
                      onClick={() => navigate("/contact-list")}
                    >
                      Back
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Footer />
        </div>
      </div>
    </div>
  );
}

export default ContactView;
