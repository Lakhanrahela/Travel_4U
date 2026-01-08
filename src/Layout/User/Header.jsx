import { Link } from 'react-router-dom'
export default function Header() {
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
                    window.location.reload();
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
                Travel4U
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
                <Link to={'/'} className="nav-item nav-link active">
                  Home
                </Link>
                <Link to={'/destination'} className="nav-item nav-link">
                  Destination
                </Link>
                <Link to={'/allpackages'} className="nav-item nav-link">
                  Packages
                </Link>
                <Link to={'/managebooking'} className="nav-item nav-link">
                   Bookings
                </Link>
                <Link to={'/contact'} className="nav-item nav-link">
                  Contact
                </Link>
                
                {/* <Link to={'/about'} className="nav-item nav-link">
                  About
                </Link>
                <Link to={'/services'} className="nav-item nav-link">
                  Services
                </Link>
                <Link to={'/blog'} className="nav-item nav-link">
                  Blog
                </Link>
                <div className="nav-item dropdown">
                  <Link
                    href="#"
                    className="nav-link dropdown-toggle"
                    data-bs-toggle="dropdown"
                  >
                    Pages
                  </Link>
                  <div className="dropdown-menu m-0">
                    <Link to={'/destination'} className="dropdown-item">
                      Destination
                    </Link>
                    <Link to={'/tour'} className="dropdown-item">
                      Explore Tour
                    </Link>
                    <Link to={'/booking'} className="dropdown-item">
                      Travel Booking
                    </Link>
                    <Link to={'/gallery'} className="dropdown-item">
                      Our Gallery
                    </Link>
                    <Link to={'/guides'} className="dropdown-item">
                      Travel Guides
                    </Link>
                    <Link to={'/testimonial'} className="dropdown-item">
                      Testimonial
                    </Link>
                    <Link to={'/404 page'} className="dropdown-item">
                      404 Page
                    </Link>
                  </div>
                </div> */}
               
              </div>
              <Link to="/allpackages
" className="btn btn-primary rounded-pill py-2 px-4 ms-lg-4">
                Book Now
              </Link>
            </div>
          </nav>
        </div>
      </>

    </>
  )
}