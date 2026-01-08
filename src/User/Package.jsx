import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  getFirestore,
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import app from "../firebase";


export default function Packages() {
  const { id } = useParams(); // destination id from URL
  const [packages, setPackages] = useState([]);
  const db = getFirestore(app);
  const navigate = useNavigate();

  useEffect(() => {
    if (!sessionStorage.getItem("email")) {
      navigate("/login");

    }
    const fetchPackages = async () => {
      let q = collection(db, "packages");
      if (id) {
        q = query(q, where("destinationId", "==", id));
      }
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPackages(data);
    };
    fetchPackages();
  }, [db, id]);

  const handleBook = (packageId) => {
    navigate(`/booking/${packageId}`);
  };

  return (
    <>
      {/* Header Start */}
      <div className="container-fluid bg-breadcrumb">
        <div className="container text-center py-5" style={{ maxWidth: 900 }}>
          <h3 className="text-white display-3 mb-4">Travel Packages</h3>
          <ol className="breadcrumb justify-content-center mb-0">
            <li className="breadcrumb-item">
              <a href="index.html">Home</a>
            </li>
            <li className="breadcrumb-item">
              <a href="#">Pages</a>
            </li>
            <li className="breadcrumb-item active text-white">Packages</li>
          </ol>
        </div>
      </div>
      {/* Header End */}
      {/* Packages Start */}
      <div className="container-fluid blog py-5">
        <div className="container py-5">
          <div className="mx-auto text-center mb-5" style={{ maxWidth: 900 }}>
            <h5 className="section-title px-3">Packages</h5>
            <h1 className="mb-0">Awesome Packages</h1>
          </div>
          <div className="row g-4">
            {packages.length === 0 ? (
              <div className="text-center w-100">
                No packages found for this destination.
              </div>
            ) : (
              packages.map((pkg) => (
                
                  <div className="col-lg-4 col-md-6">
                    <div className="blog-item">
                      <div className="blog-img">
                        <div className="blog-img-inner">
                          <img
                            className="img-fluid w-100 rounded-top"
                            style={{height: "300px", objectFit: "cover"}}
                          src={pkg.imageUrl}
                            alt="Image"
                          />
                          <div className="blog-icon">
                            <Link to={`/booking/${pkg.id}`} className="my-auto">
                              <i className="fas fa-link fa-2x text-white" />
                            </Link>
                          </div>
                        </div>
                        {/* <div className="blog-info d-flex align-items-center border border-start-0 border-end-0">
                          <small className="flex-fill text-center border-end py-2">
                            <i className="fa fa-calendar-alt text-primary me-2" />
                            28 Jan 2050
                          </small>
                          <a
                            href="#"
                            className="btn-hover flex-fill text-center text-white border-end py-2"
                          >
                            <i className="fa fa-thumbs-up text-primary me-2" />
                            1.7K
                          </a>
                          <a
                            href="#"
                            className="btn-hover flex-fill text-center text-white py-2"
                          >
                            <i className="fa fa-comments text-primary me-2" />
                            1K
                          </a>
                        </div> */}
                      </div>
                      <div className="blog-content border border-top-0 rounded-bottom p-4">
                      <p className="mb-3">Posted By: Royal Hamblin </p>
                      <Link to={`/booking/${pkg.id}`} className="h4">
                        {pkg.packageName}
                        </Link>
                        <p className="my-3">
                          {pkg.description.length > 100
                            ? pkg.description.substring(0, 100) + "..."
                            : pkg.description}
                        </p>
                      <Link to={`/booking/${pkg.id}`} className="btn btn-primary rounded-pill py-2 px-4">
                       Book Now
                      </Link>

                      </div>
                    </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      {/* Packages End */}
      {/* Tour Booking Start */}
      <div className="container-fluid booking py-5">
        <div className="container py-5">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <h5 className="section-booking-title pe-3">Booking</h5>
              <h1 className="text-white mb-4">Online Booking</h1>
              <p className="text-white mb-4">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Aspernatur maxime ullam esse fuga blanditiis accusantium pariatur
                quis sapiente, veniam doloribus praesentium? Repudiandae iste
                voluptatem fugiat doloribus quasi quo iure officia.
              </p>
              <p className="text-white mb-4">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Aspernatur maxime ullam esse fuga blanditiis accusantium pariatur
                quis sapiente, veniam doloribus praesentium? Repudiandae iste
                voluptatem fugiat doloribus quasi quo iure officia.
              </p>
              <a
                href="#"
                className="btn btn-light text-primary rounded-pill py-3 px-5 mt-2"
              >
                Read More
              </a>
            </div>
            <div className="col-lg-6">
              <h1 className="text-white mb-3">Book A Tour Deals</h1>
              <p className="text-white mb-4">
                Get{" "}
                <span className="text-warning">50% Off</span> On Your First
                Adventure Trip With Travela. Get More Deal Offers Here.
              </p>
              <form>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="text"
                        className="form-control bg-white border-0"
                        id="name"
                        placeholder="Your Name"
                      />
                      <label htmlFor="name">Your Name</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="email"
                        className="form-control bg-white border-0"
                        id="email"
                        placeholder="Your Email"
                      />
                      <label htmlFor="email">Your Email</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div
                      className="form-floating date"
                      id="date3"
                      data-target-input="nearest"
                    >
                      <input
                        type="text"
                        className="form-control bg-white border-0"
                        id="datetime"
                        placeholder="Date & Time"
                        data-target="#date3"
                        data-toggle="datetimepicker"
                      />
                      <label htmlFor="datetime">Date &amp; Time</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <select
                        className="form-select bg-white border-0"
                        id="select1"
                      >
                        <option value={1}>Destination 1</option>
                        <option value={2}>Destination 2</option>
                        <option value={3}>Destination 3</option>
                      </select>
                      <label htmlFor="select1">Destination</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <select
                        className="form-select bg-white border-0"
                        id="SelectPerson"
                      >
                        <option value={1}>Persons 1</option>
                        <option value={2}>Persons 2</option>
                        <option value={3}>Persons 3</option>
                      </select>
                      <label htmlFor="SelectPerson">Persons</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <select
                        className="form-select bg-white border-0"
                        id="CategoriesSelect"
                      >
                        <option value={1}>Kids</option>
                        <option value={2}>1</option>
                        <option value={3}>2</option>
                        <option value={3}>3</option>
                      </select>
                      <label htmlFor="CategoriesSelect">Categories</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating">
                      <textarea
                        className="form-control bg-white border-0"
                        placeholder="Special Request"
                        id="message"
                        style={{ height: 100 }}
                        defaultValue={""}
                      />
                      <label htmlFor="message">Special Request</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <button
                      className="btn btn-primary text-white w-100 py-3"
                      type="submit"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* Tour Booking End */}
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
  );
}