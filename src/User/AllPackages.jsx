import React, { useEffect, useState } from "react";
import { getFirestore, collection, getDocs } from "firebase/firestore";
import app from "../firebase";
import { Link, useNavigate } from "react-router-dom";
import { FadeLoader } from "react-spinners";


export default function AllPackages() {
    const [packages, setPackages] = useState([]);
    const [destinations, setDestinations] = useState([]);
    const db = getFirestore(app);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (!sessionStorage.getItem("email")) {
            navigate("/login");

        }
        setLoading(true)
        const fetchData = async () => {
            const pkgSnap = await getDocs(collection(db, "packages"));
            const destSnap = await getDocs(collection(db, "destinations"));
            setPackages(pkgSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
            setDestinations(destSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
            setLoading(false);
        };
        fetchData();
    }, [db]);

    const getDestinationName = (id) => {
        const dest = destinations.find(d => d.id === id);
        return dest ? dest.destinationName : "-";
    };

    const handleBook = (packageId) => {
        navigate(`/booking/${packageId}`);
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
                </div>
                :
                <>
                    <div className="container-fluid bg-breadcrumb">
                        <div className="container text-center py-5" style={{ maxWidth: 900 }}>
                            <h3 className="text-white display-3 mb-4">All Packages</h3>
                            <ol className="breadcrumb justify-content-center mb-0">
                                <li className="breadcrumb-item">
                                    <a href="index.html">Home</a>
                                </li>
                                <li className="breadcrumb-item active text-white">All Packages</li>
                            </ol>
                        </div>
                    </div>
                    <div className="container-fluid blog py-5">
                        <div className="container py-5">
                            <div className="mx-auto text-center mb-5" style={{ maxWidth: 900 }}>
                                <h5 className="section-title px-3">Packages</h5>
                                <h1 className="mb-0">All Available Packages</h1>
                            </div>
                            <div className="row g-4 justify-content-center">
                                {packages.length === 0 ? (
                                    <div className="text-center w-100">No packages found.</div>
                                ) : (
                                    packages.map(pkg => (
                                        <div className="col-lg-4 col-md-6">
                                            <div className="blog-item">
                                                <div className="blog-img">
                                                    <div className="blog-img-inner">
                                                        <img
                                                            className="img-fluid w-100 rounded-top"
                                                            style={{ height: "300px", objectFit: "cover" }}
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
                </>}


        </>
    );
}
