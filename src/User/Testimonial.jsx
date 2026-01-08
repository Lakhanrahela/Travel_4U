export default function Testimonial(){
    return(
        <>
        <>
  {/* Header Start */}
  <div className="container-fluid bg-breadcrumb">
    <div className="container text-center py-5" style={{ maxWidth: 900 }}>
      <h3 className="text-white display-3 mb-4">Our Testimonial</h3>
      <ol className="breadcrumb justify-content-center mb-0">
        <li className="breadcrumb-item">
          <a href="index.html">Home</a>
        </li>
        <li className="breadcrumb-item">
          <a href="#">Pages</a>
        </li>
        <li className="breadcrumb-item active text-white">Testimonial</li>
      </ol>
    </div>
  </div>
  {/* Header End */}
  {/* Testimonial Start */}
  <div className="container-fluid testimonial py-5">
    <div className="container py-5">
      <div className="mx-auto text-center mb-5" style={{ maxWidth: 900 }}>
        <h5 className="section-title px-3">Testimonial</h5>
        <h1 className="mb-0">Our Clients Say!!!</h1>
      </div>
      <div className="testimonial-carousel owl-carousel">
        <div className="testimonial-item text-center rounded pb-4">
          <div className="testimonial-comment bg-light rounded p-4">
            <p className="text-center mb-5">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quis
              nostrum cupiditate, eligendi repellendus saepe illum earum
              architecto dicta quisquam quasi porro officiis. Vero reiciendis,
            </p>
          </div>
          <div className="testimonial-img p-1">
            <img
              src="img/testimonial-1.jpg"
              className="img-fluid rounded-circle"
              alt="Image"
            />
          </div>
          <div style={{ marginTop: "-35px" }}>
            <h5 className="mb-0">John Abraham</h5>
            <p className="mb-0">New York, USA</p>
            <div className="d-flex justify-content-center">
              <i className="fas fa-star text-primary" />
              <i className="fas fa-star text-primary" />
              <i className="fas fa-star text-primary" />
              <i className="fas fa-star text-primary" />
              <i className="fas fa-star text-primary" />
            </div>
          </div>
        </div>
        <div className="testimonial-item text-center rounded pb-4">
          <div className="testimonial-comment bg-light rounded p-4">
            <p className="text-center mb-5">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quis
              nostrum cupiditate, eligendi repellendus saepe illum earum
              architecto dicta quisquam quasi porro officiis. Vero reiciendis,
            </p>
          </div>
          <div className="testimonial-img p-1">
            <img
              src="img/testimonial-2.jpg"
              className="img-fluid rounded-circle"
              alt="Image"
            />
          </div>
          <div style={{ marginTop: "-35px" }}>
            <h5 className="mb-0">John Abraham</h5>
            <p className="mb-0">New York, USA</p>
            <div className="d-flex justify-content-center">
              <i className="fas fa-star text-primary" />
              <i className="fas fa-star text-primary" />
              <i className="fas fa-star text-primary" />
              <i className="fas fa-star text-primary" />
              <i className="fas fa-star text-primary" />
            </div>
          </div>
        </div>
        <div className="testimonial-item text-center rounded pb-4">
          <div className="testimonial-comment bg-light rounded p-4">
            <p className="text-center mb-5">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quis
              nostrum cupiditate, eligendi repellendus saepe illum earum
              architecto dicta quisquam quasi porro officiis. Vero reiciendis,
            </p>
          </div>
          <div className="testimonial-img p-1">
            <img
              src="img/testimonial-3.jpg"
              className="img-fluid rounded-circle"
              alt="Image"
            />
          </div>
          <div style={{ marginTop: "-35px" }}>
            <h5 className="mb-0">John Abraham</h5>
            <p className="mb-0">New York, USA</p>
            <div className="d-flex justify-content-center">
              <i className="fas fa-star text-primary" />
              <i className="fas fa-star text-primary" />
              <i className="fas fa-star text-primary" />
              <i className="fas fa-star text-primary" />
              <i className="fas fa-star text-primary" />
            </div>
          </div>
        </div>
        <div className="testimonial-item text-center rounded pb-4">
          <div className="testimonial-comment bg-light rounded p-4">
            <p className="text-center mb-5">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quis
              nostrum cupiditate, eligendi repellendus saepe illum earum
              architecto dicta quisquam quasi porro officiis. Vero reiciendis,
            </p>
          </div>
          <div className="testimonial-img p-1">
            <img
              src="img/testimonial-4.jpg"
              className="img-fluid rounded-circle"
              alt="Image"
            />
          </div>
          <div style={{ marginTop: "-35px" }}>
            <h5 className="mb-0">John Abraham</h5>
            <p className="mb-0">New York, USA</p>
            <div className="d-flex justify-content-center">
              <i className="fas fa-star text-primary" />
              <i className="fas fa-star text-primary" />
              <i className="fas fa-star text-primary" />
              <i className="fas fa-star text-primary" />
              <i className="fas fa-star text-primary" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Testimonial End */}
  {/* Subscribe Start */}
  <div className="container-fluid subscribe py-5">
    <div className="container text-center py-5">
      <div className="mx-auto text-center" style={{ maxWidth: 900 }}>
        <h5 className="subscribe-title px-3">Subscribe</h5>
        <h1 className="text-white mb-4">Our Newsletter</h1>
        <p className="text-white mb-5">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum
          tempore nam, architecto doloremque velit explicabo? Voluptate sunt
          eveniet fuga eligendi! Expedita laudantium fugiat corrupti eum cum
          repellat a laborum quasi.
        </p>
        <div className="position-relative mx-auto">
          <input
            className="form-control border-primary rounded-pill w-100 py-3 ps-4 pe-5"
            type="text"
            placeholder="Your email"
          />
          <button
            type="button"
            className="btn btn-primary rounded-pill position-absolute top-0 end-0 py-2 px-4 mt-2 me-2"
          >
            Subscribe
          </button>
        </div>
      </div>
    </div>
  </div>
  {/* Subscribe End */}
</>

        </>
    )
}