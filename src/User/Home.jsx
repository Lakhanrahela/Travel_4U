import { Link } from "react-router-dom"


export default function Home(){
    return(
        <>
        <>
  {/* Carousel Start */}
  <div className="carousel-header">
    <div id="carouselId" className="carousel slide" data-bs-ride="carousel">
      <ol className="carousel-indicators">
        <li
          data-bs-target="#carouselId"
          data-bs-slide-to={0}
          className="active"
        />
        <li data-bs-target="#carouselId" data-bs-slide-to={1} />
        <li data-bs-target="#carouselId" data-bs-slide-to={2} />
      </ol>
      <div className="carousel-inner" role="listbox">
        <div className="carousel-item active">
          <img src="img/carousel-2.jpg" className="img-fluid" alt="Image" />
          <div className="carousel-caption">
            <div className="p-3" style={{ maxWidth: 900 }}>
              <h4
                className="text-white text-uppercase fw-bold mb-4"
                style={{ letterSpacing: 3 }}
              >
                Explore The World
              </h4>
              <h1 className="display-2 text-capitalize text-white mb-4">
                Let's The World Together!
              </h1>
              <p className="mb-5 fs-5">
                        Explore the world with passion, discover new places, meet people, and create unforgettable memories with every journey you take.


              </p>
              <div className="d-flex align-items-center justify-content-center">
                        <Link className="btn-hover-bg btn btn-primary rounded-pill text-white py-3 px-5"
                          to="/destination"
                        >
                          Discover Now
                        </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="carousel-item">
          <img src="img/carousel-1.jpg" className="img-fluid" alt="Image" />
          <div className="carousel-caption">
            <div className="p-3" style={{ maxWidth: 900 }}>
              <h4
                className="text-white text-uppercase fw-bold mb-4"
                style={{ letterSpacing: 3 }}
              >
                Explore The World
              </h4>
              <h1 className="display-2 text-capitalize text-white mb-4">
                Find Your Perfect Tour At Travel
              </h1>
              <p className="mb-5 fs-5">
                        Let’s explore the world together, sharing adventures, cultures, and beautiful moments that inspire and connect us all deeply.
              </p>
              <div className="d-flex align-items-center justify-content-center">
                        <Link className="btn-hover-bg btn btn-primary rounded-pill text-white py-3 px-5"
                          to="/destination"
                        >
                          Discover Now
                        </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="carousel-item">
          <img src="img/carousel-3.jpg" className="img-fluid" alt="Image" />
          <div className="carousel-caption">
            <div className="p-3" style={{ maxWidth: 900 }}>
              <h4
                className="text-white text-uppercase fw-bold mb-4"
                style={{ letterSpacing: 3 }}
              >
                Explore The World
              </h4>
              <h1 className="display-2 text-capitalize text-white mb-4">
                You Like To Go?
              </h1>
              <p className="mb-5 fs-5">
                        Travel opens minds and hearts—let’s the world together, embrace diversity, and experience the beauty of life worldwide.
              </p>
              <div className="d-flex align-items-center justify-content-center">
                <Link                  className="btn-hover-bg btn btn-primary rounded-pill text-white py-3 px-5"
                          to="/destination"
                >
                  Discover Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselId"
        data-bs-slide="prev"
      >
        <span
          className="carousel-control-prev-icon btn bg-primary"
          aria-hidden="false"
        />
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselId"
        data-bs-slide="next"
      >
        <span
          className="carousel-control-next-icon btn bg-primary"
          aria-hidden="false"
        />
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  </div>
  {/* Carousel End */}
  
  {/* Navbar & Hero End */}
  {/* About Start */}
  <div className="container-fluid about py-5">
    <div className="container py-5">
      <div className="row g-5 align-items-center">
        <div className="col-lg-5">
          <div
            className="h-100"
            style={{
              border: "50px solid",
              borderColor: "transparent #13357B transparent #13357B"
            }}
          >
            <img
              src="img/about-img.jpg"
              className="img-fluid w-100 h-100"
              alt=""
            />
          </div>
        </div>
        <div
          className="col-lg-7"
          style={{
            background:
              "linear-gradient(rgba(255, 255, 255, .8), rgba(255, 255, 255, .8)), url(img/about-img-1.png)"
          }}
        >
          <h5 className="section-about-title pe-3">About Us</h5>
          <h1 className="mb-4">
            Welcome to <span className="text-primary">Travel4U</span>
          </h1>
          <p className="mb-4">
                    Welcome to Travel4U, your trusted companion for unforgettable journeys and seamless travel experiences. At Travel4U, we believe that every journey tells a story, and we’re here to help you write yours—whether it's an adventurous escape, a romantic getaway, or a peaceful retreat.

                   
          </p>
          <p className="mb-4">
                    We specialize in offering handpicked destinations, tailored travel packages, and hassle-free booking services that make exploring the world easier than ever. Our team is passionate about delivering top-notch customer service, ensuring your travel dreams become reality—smoothly and affordably.

                    Let Travel4U guide your next adventure. Discover new cultures, explore breathtaking landscapes, and create memories that last a lifetime. With us, the world is just a click away!
          </p>
          <div className="row gy-2 gx-4 mb-4">
            <div className="col-sm-6">
              <p className="mb-0">
                <i className="fa fa-arrow-right text-primary me-2" />
                Customize Booking
              </p>
            </div>
            <div className="col-sm-6">
              <p className="mb-0">
                <i className="fa fa-arrow-right text-primary me-2" />
                        Safe journey
              </p>
            </div>
            <div className="col-sm-6">
              <p className="mb-0">
                <i className="fa fa-arrow-right text-primary me-2" />5 Star
                Accommodations
              </p>
            </div>
            <div className="col-sm-6">
              <p className="mb-0">
                <i className="fa fa-arrow-right text-primary me-2" />
                New Location Updates
              </p>
            </div>
            <div className="col-sm-6">
              <p className="mb-0">
                <i className="fa fa-arrow-right text-primary me-2" />
                150 Premium City Tours
              </p>
            </div>
            <div className="col-sm-6">
              <p className="mb-0">
                <i className="fa fa-arrow-right text-primary me-2" />
                24/7 Service
              </p>
            </div>
          </div>
          <Link className="btn btn-primary rounded-pill py-3 px-5 mt-2" to="/register">
            Register
          </Link>
        </div>
      </div>
    </div>
  </div>
  {/* About End */}
  {/* Services Start */}
  {/* <div className="container-fluid bg-light service py-5">
    <div className="container py-5">
      <div className="mx-auto text-center mb-5" style={{ maxWidth: 900 }}>
        <h5 className="section-title px-3">Searvices</h5>
        <h1 className="mb-0">Our Services</h1>
      </div>
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="row g-4">
            <div className="col-12">
              <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 pe-0">
                <div className="service-content text-end">
                  <h5 className="mb-4">WorldWide Tours</h5>
                  <p className="mb-0">
                    Dolor sit amet consectetur adipisicing elit. Non alias eum,
                    suscipit expedita corrupti officiis debitis possimus nam
                    laudantium beatae quidem dolore consequuntur voluptate rem
                    reiciendis, omnis sequi harum earum.
                  </p>
                </div>
                <div className="service-icon p-4">
                  <i className="fa fa-globe fa-4x text-primary" />
                </div>
              </div>
            </div>
            <div className="col-12">
              <div className="service-content-inner d-flex align-items-center  bg-white border border-primary rounded p-4 pe-0">
                <div className="service-content text-end">
                  <h5 className="mb-4">Hotel Reservation</h5>
                  <p className="mb-0">
                    Dolor sit amet consectetur adipisicing elit. Non alias eum,
                    suscipit expedita corrupti officiis debitis possimus nam
                    laudantium beatae quidem dolore consequuntur voluptate rem
                    reiciendis, omnis sequi harum earum.
                  </p>
                </div>
                <div className="service-icon p-4">
                  <i className="fa fa-hotel fa-4x text-primary" />
                </div>
              </div>
            </div>
            <div className="col-12">
              <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 pe-0">
                <div className="service-content text-end">
                  <h5 className="mb-4">Travel Guides</h5>
                  <p className="mb-0">
                    Dolor sit amet consectetur adipisicing elit. Non alias eum,
                    suscipit expedita corrupti officiis debitis possimus nam
                    laudantium beatae quidem dolore consequuntur voluptate rem
                    reiciendis, omnis sequi harum earum.
                  </p>
                </div>
                <div className="service-icon p-4">
                  <i className="fa fa-user fa-4x text-primary" />
                </div>
              </div>
            </div>
            <div className="col-12">
              <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 pe-0">
                <div className="service-content text-end">
                  <h5 className="mb-4">Event Management</h5>
                  <p className="mb-0">
                    Dolor sit amet consectetur adipisicing elit. Non alias eum,
                    suscipit expedita corrupti officiis debitis possimus nam
                    laudantium beatae quidem dolore consequuntur voluptate rem
                    reiciendis, omnis sequi harum earum.
                  </p>
                </div>
                <div className="service-icon p-4">
                  <i className="fa fa-cog fa-4x text-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="row g-4">
            <div className="col-12">
              <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 ps-0">
                <div className="service-icon p-4">
                  <i className="fa fa-globe fa-4x text-primary" />
                </div>
                <div className="service-content">
                  <h5 className="mb-4">WorldWide Tours</h5>
                  <p className="mb-0">
                    Dolor sit amet consectetur adipisicing elit. Non alias eum,
                    suscipit expedita corrupti officiis debitis possimus nam
                    laudantium beatae quidem dolore consequuntur voluptate rem
                    reiciendis, omnis sequi harum earum.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-12">
              <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 ps-0">
                <div className="service-icon p-4">
                  <i className="fa fa-hotel fa-4x text-primary" />
                </div>
                <div className="service-content">
                  <h5 className="mb-4">Hotel Reservation</h5>
                  <p className="mb-0">
                    Dolor sit amet consectetur adipisicing elit. Non alias eum,
                    suscipit expedita corrupti officiis debitis possimus nam
                    laudantium beatae quidem dolore consequuntur voluptate rem
                    reiciendis, omnis sequi harum earum.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-12">
              <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 ps-0">
                <div className="service-icon p-4">
                  <i className="fa fa-user fa-4x text-primary" />
                </div>
                <div className="service-content">
                  <h5 className="mb-4">Travel Guides</h5>
                  <p className="mb-0">
                    Dolor sit amet consectetur adipisicing elit. Non alias eum,
                    suscipit expedita corrupti officiis debitis possimus nam
                    laudantium beatae quidem dolore consequuntur voluptate rem
                    reiciendis, omnis sequi harum earum.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-12">
              <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 ps-0">
                <div className="service-icon p-4">
                  <i className="fa fa-cog fa-4x text-primary" />
                </div>
                <div className="service-content">
                  <h5 className="mb-4">Event Management</h5>
                  <p className="mb-0">
                    Dolor sit amet consectetur adipisicing elit. Non alias eum,
                    suscipit expedita corrupti officiis debitis possimus nam
                    laudantium beatae quidem dolore consequuntur voluptate rem
                    reiciendis, omnis sequi harum earum.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-12">
          <div className="text-center">
            <a className="btn btn-primary rounded-pill py-3 px-5 mt-2" href="">
              Service More
            </a>
          </div>
        </div>
      </div>
    </div>
  </div> */}
  {/* Services End */}
 
</>

        </>
    )
}