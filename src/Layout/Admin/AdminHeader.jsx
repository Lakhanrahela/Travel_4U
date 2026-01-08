import React from "react";
import { Link, useNavigate } from "react-router-dom";


export default function AdminHeader() {
  const navigate = useNavigate();
  return (
    <>
      <>
        {/* Topbar Start */}
        <div className="container-fluid bg-primary px-5 d-none d-lg-block">
          <div className="row gx-0">
            <div className="col-lg-8 text-center text-lg-start mb-2 mb-lg-0">
              <div
                className="d-inline-flex align-items-center"
                style={{ height: 45 }}
              >
                <a
                  className="btn btn-sm btn-outline-light btn-sm-square rounded-circle me-2"
                  href=""
                >
                  <i className="fab fa-twitter fw-normal" />
                </a>
                <a
                  className="btn btn-sm btn-outline-light btn-sm-square rounded-circle me-2"
                  href=""
                >
                  <i className="fab fa-facebook-f fw-normal" />
                </a>
                <a
                  className="btn btn-sm btn-outline-light btn-sm-square rounded-circle me-2"
                  href=""
                >
                  <i className="fab fa-linkedin-in fw-normal" />
                </a>
                <a
                  className="btn btn-sm btn-outline-light btn-sm-square rounded-circle me-2"
                  href=""
                >
                  <i className="fab fa-instagram fw-normal" />
                </a>
                <a
                  className="btn btn-sm btn-outline-light btn-sm-square rounded-circle"
                  href=""
                >
                  <i className="fab fa-youtube fw-normal" />
                </a>
              </div>
            </div>
            <div className="col-lg-4 text-center text-lg-end">
              <div
                className="d-inline-flex align-items-center"
                style={{ height: 45 }}
              >
                {sessionStorage.getItem("isLogin") ?
                  <>

                    <button className='btn' onClick={() => {
                      sessionStorage.removeItem("email");
                      sessionStorage.removeItem("uid");
                      sessionStorage.removeItem("isLogin");
                     
                      navigate("/login");
                    }}>
                      <small className="me-3 text-light">
                        <i className="fa fa-sign-out-alt me-2" />
                        Logout
                      </small>
                    </button>
                  </>
                  :
                  <>
                    <Link to="/login">
                      <small className="me-3 text-light">
                        <i className="fa fa-sign-in-alt me-2" />
                        Login
                      </small>
                    </Link>
                    <Link to="/register">
                      <small className="me-3 text-light">
                        <i className="fa fa-user me-2" />
                        Register
                      </small>
                    </Link>
                  </>
                }



              </div>
            </div>
          </div>
        </div>
        {/* Topbar End */}
        {/* Navbar & Hero Start */}
        <div className="container-fluid position-relative p-0">
          <nav className="navbar navbar-expand-lg navbar-light px-4 px-lg-5 py-3 py-lg-0" >
            <a href="" className="navbar-brand p-0">
              <h1 className="m-0">
                <i className="fa fa-map-marker-alt me-3" />
                Travela
              </h1>
              {/* <img src="img/logo.png" alt="Logo"> */}
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarCollapse"
            >
              <span className="fa fa-bars" />
            </button>
            <div className="collapse navbar-collapse" id="navbarCollapse">
              <div className="navbar-nav ms-auto py-0">
                <Link to="/admin" className="nav-item nav-link active">
                  Home
                </Link>
               
                <div className="nav-item dropdown">
                  <a
                    href="#"
                    className="nav-link dropdown-toggle"
                    data-bs-toggle="dropdown" >
                    Destination
                  </a>
                  <div className="dropdown-menu m-0">
                    <Link to="destination/add" className="dropdown-item">
                      Add Destination
                    </Link>
                    <Link to="destination" className="dropdown-item">
                      Manage Destination
                    </Link>

                  </div>
                </div>
                <div className="nav-item dropdown">
                  <a
                    href="#"
                    className="nav-link dropdown-toggle"
                    data-bs-toggle="dropdown" >
                    Package
                  </a>
                  <div className="dropdown-menu m-0">
                    <Link to="package/add" className="dropdown-item">
                      Add Package
                    </Link>
                    <Link to="package" className="dropdown-item">
                      Manage Package
                    </Link>

                  </div>
                </div>
                
                {/* <div className="nav-item dropdown">
                  <a
                    href="#"
                    className="nav-link dropdown-toggle"
                    data-bs-toggle="dropdown"
                  >
                    Pages
                  </a>
                  <div className="dropdown-menu m-0">
                    <a href="destination.html" className="dropdown-item">
                      Destination
                    </a>
                    <a href="tour.html" className="dropdown-item">
                      Explore Tour
                    </a>
                    <a href="booking.html" className="dropdown-item">
                      Travel Booking
                    </a>
                    <a href="gallery.html" className="dropdown-item">
                      Our Gallery
                    </a>
                    <a href="guides.html" className="dropdown-item">
                      Travel Guides
                    </a>
                    <a href="testimonial.html" className="dropdown-item">
                      Testimonial
                    </a>
                    <a href="404.html" className="dropdown-item">
                      404 Page
                    </a>
                  </div>
                </div> */}

                <Link to="managebooking" className="nav-item nav-link">
                  Manage Booking
                </Link>
                
                <Link to="userEnquiry" className="nav-item nav-link">
                  Enquiry
                </Link>
              </div>
              <button onClick={() => {
                sessionStorage.removeItem("email");
                sessionStorage.removeItem("uid");
                sessionStorage.removeItem("isLogin");

                navigate("/login");
              }} className="btn btn-primary rounded-pill py-2 px-4 ms-lg-4">
                Logout
              </button>
            </div>
          </nav>
        </div>
      </>

    </>
  )
}