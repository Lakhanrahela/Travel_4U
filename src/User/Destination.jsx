import React, { useEffect, useState } from "react";
import { getFirestore, collection, getDocs } from "firebase/firestore";
import app from "../firebase";
import { Link, useNavigate } from "react-router-dom";
import { FadeLoader } from "react-spinners";


export default function Destination() {
  const [destinations, setDestinations] = useState([]);
  const db = getFirestore(app);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!sessionStorage.getItem("email")) {
      navigate("/login");

    }
    setLoading(true)
    const fetchDestinations = async () => {
      const querySnapshot = await getDocs(collection(db, "destinations"));
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setDestinations(data);
      setLoading(false);
    };
    fetchDestinations();
  }, [db]);

  const handleCardClick = (destinationId) => {
    navigate(`/packages/${destinationId}`);
  };

  return (
    <>
      {loading ?
         <div style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            height: "100vh",
                            background: "#fff",
                            zIndex: 9999,
                            position: "fixed",
                            top: 0,
                            left: 0,
                            width: "100vw"
                        }}>
                            <FadeLoader color="#0d6efd" height={20} width={6} radius={2} margin={2} />
                        </div> : 
                      <>

          {/* Header Start */}
          <div className="container-fluid bg-breadcrumb">
            <div className="container text-center py-5" style={{ maxWidth: 900 }}>
              <h3 className="text-white display-3 mb-4">Travel Destination</h3>
              <ol className="breadcrumb justify-content-center mb-0">
                <li className="breadcrumb-item">
                  <a href="index.html">Home</a>
                </li>
                <li className="breadcrumb-item">
                  <a href="#">Pages</a>
                </li>
                <li className="breadcrumb-item active text-white">Destination</li>
              </ol>
            </div>
          </div>
          {/* Header End */}
          {/* Destination Start */}
          <div className="container-fluid ExploreTour  py-5">
            <div className="container py-5">
              <div className="mx-auto text-center mb-5" style={{ maxWidth: 900 }}>
                <h5 className="section-title px-3">Destination</h5>
                <h1 className="mb-0">Popular Destination</h1>
              </div>

              <div className="tab-content">
                <div id="NationalTab-1" className="tab-pane fade show p-0 active">
                  <div className="row justify-content-center g-4">
                    {destinations.length === 0 ? (
                      <div className="text-center w-100">No destinations found.</div>
                    ) : (
                      destinations.map(dest => (

                        // old 
                        //   <div className="col-lg-4 col-md-6">
                        //     <div className="blog-item">
                        //       <div className="blog-img">
                        //         <div className="blog-img-inner">
                        //           <img
                        //             className="img-fluid w-100 rounded-top"
                        //             style={{height: "300px", objectFit: "cover"}}
                        //             src={dest.imageUrl}
                        //             alt="Image"
                        //           />
                        //           <div className="blog-icon">
                        //             <Link to={`/packages/${dest.id}`} className="my-auto">
                        //               <i className="fas fa-link fa-2x text-white" />
                        //             </Link>
                        //           </div>
                        //         </div>
                        //         {/* <div className="blog-info d-flex align-items-center border border-start-0 border-end-0">
                        //           <small className="flex-fill text-center border-end py-2">
                        //             <i className="fa fa-calendar-alt text-primary me-2" />
                        //             28 Jan 2050
                        //           </small>
                        //           <a
                        //             href="#"
                        //             className="btn-hover flex-fill text-center text-white border-end py-2"
                        //           >
                        //             <i className="fa fa-thumbs-up text-primary me-2" />
                        //             1.7K
                        //           </a>
                        //           <a
                        //             href="#"
                        //             className="btn-hover flex-fill text-center text-white py-2"
                        //           >
                        //             <i className="fa fa-comments text-primary me-2" />
                        //             1K
                        //           </a>
                        //         </div> */}
                        //       </div>
                        //       <div className="blog-content border border-top-0 rounded-bottom p-4">
                        //         <Link to={`/packages/${dest.id}`} className="h4">
                        //           {dest.destinationName}
                        //         </Link>
                        //         <p className="my-3">
                        //           {dest.description.length > 100
                        //             ? dest.description.substring(0, 100) + "..."
                        //             : dest.description}
                        //         </p>

                        //       </div>
                        //     </div>
                        // </div>
                        <div className="col-md-6 col-lg-4">
                          <Link to={`/packages/${dest.id}`} className="my-auto">
                          <div className="national-item">
                            <img
                              src={dest.imageUrl}
                              style={{ height: "250px", objectFit: "cover" }}
                              className="img-fluid w-100 rounded"
                              alt="Image"
                            />
                            <div className="national-content">
                              <div className="national-info">
                                <h5 className="text-white text-uppercase mb-2">
                                  {dest.destinationName}
                                  <i className="fa fa-arrow-right ms-2" />
                                </h5>
                                
                                
                              </div>
                            </div>
                            <div className="national-plus-icon">
                              <Link to={`/packages/${dest.id}`} className="my-auto">
                                <i className="fas fa-link fa-2x text-white" />
                              </Link>
                            </div>
                          </div>
                        </Link>
                        </div>
                      ))
                    )}
                  </div>

                  </div>
                </div>
              
            </div>
          </div>
          {/* Destination End */}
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
                      </>}

    </>
  );
}