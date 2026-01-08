import React, { useEffect, useState } from "react";
import app from "../../firebase";
import { getFirestore, collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { FadeLoader } from "react-spinners";

export default function ManagePackages() {
    const [packages, setPackages] = useState([]);
    const [destinations, setDestinations] = useState([]);
    const db = getFirestore(app);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);


    useEffect(() => {

        if (sessionStorage.getItem("email") != "admin@gmail.com") {
            navigate("/login");

          }
        const fetchData = async () => {
            setLoading(true);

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

    const handleDelete = async (id) => {
        setLoading(true);
        try {
            await deleteDoc(doc(db, "packages", id));
            setPackages(packages.filter(pkg => pkg.id !== id));
            toast.success("Package deleted!");
        } catch (error) {
            toast.error("Error deleting package: " + error.message);
        }
        setLoading(false);
    };

    return (
        <>
            <ToastContainer position="top-right" autoClose={3000} />
            {loading?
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
                            <h3 className="text-white display-3 mb-4">Manage Packages</h3>
                            <ol className="breadcrumb justify-content-center mb-0">
                                <li className="breadcrumb-item">
                                    <a href="index.html">Home</a>
                                </li>
                                <li className="breadcrumb-item">
                                    <a href="#">Admin</a>
                                </li>
                                <li className="breadcrumb-item active text-white">Manage Packages</li>
                            </ol>
                        </div>
                    </div>
                    <div className="container py-5">
                        <div className="mx-auto text-center mb-5" style={{ maxWidth: 900 }}>
                            <h5 className="section-title px-3">Manage Packages</h5>
                            <h1 className="mb-0">Package List</h1>
                        </div>
                        <div className="table-responsive">
                            <table className="table table-bordered">
                                <thead>
                                    <tr>
                                        <th>Image</th>
                                        <th>Package Name</th>
                                        <th>Destination</th>
                                        <th>Price</th>
                                        <th>Duration</th>
                                        <th>Description</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {packages.map(pkg => (
                                        <tr key={pkg.id}>
                                            <td>{pkg.imageUrl && <img src={pkg.imageUrl} alt="" style={{ width: 80, height: 50, objectFit: 'cover' }} />}</td>
                                            <td>{pkg.packageName}</td>
                                            <td>{getDestinationName(pkg.destinationId)}</td>
                                            <td>{pkg.price}</td>
                                            <td>{pkg.duration}</td>
                                            <td>{pkg.description}</td>
                                            <td>
                                                <button className="btn btn-primary btn-sm me-2" onClick={() => navigate(`/admin/package/update/${pkg.id}`)}>
                                                    Update
                                                </button>
                                                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(pkg.id)}>
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div></>
        }
           
        </>
    );
}
