import React, { useState, useEffect } from "react";
import app from "../../firebase";
import { getFirestore, collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { FadeLoader } from "react-spinners";

function ManageDestination() {
    const [destinations, setDestinations] = useState([]);
    const db = getFirestore(app);
    const navigate = useNavigate();
    const [loading,setLoading]=useState(false)

    // Fetch destinations
    useEffect(() => {
        if (sessionStorage.getItem("email") != "admin@gmail.com") {
            navigate("/login");

          }
          
        const fetchDestinations = async () => {
            setLoading(true)
            const querySnapshot = await getDocs(collection(db, "destinations"));
            const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setDestinations(data);
            setLoading(false)
        };
        fetchDestinations();
    }, [db]);

    // Delete destination
    const handleDelete = async (id) => {
        setLoading(true)
        try {
            await deleteDoc(doc(db, "destinations", id));
            setDestinations(destinations.filter(dest => dest.id !== id));
            toast.success("Destination deleted!");
        } catch (error) {
            toast.error("Error deleting destination: " + error.message);
        }
        setLoading(false)
    };

    return (
        <>
            <ToastContainer position="top-right" autoClose={3000} />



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

                    <div className="container-fluid bg-breadcrumb">
                        <div className="container text-center py-5" style={{ maxWidth: 900 }}>
                            <h3 className="text-white display-3 mb-4">Manage Destinations</h3>
                            <ol className="breadcrumb justify-content-center mb-0">
                                <li className="breadcrumb-item">
                                    <a href="index.html">Home</a>
                                </li>
                                <li className="breadcrumb-item">
                                    <a href="#">Admin</a>
                                </li>
                                <li className="breadcrumb-item active text-white">Manage Destinations</li>
                            </ol>
                        </div>
                    </div>
                    <div className="container py-5">
                        <div className="mx-auto text-center mb-5" style={{ maxWidth: 900 }}>
                            <h5 className="section-title px-3">Manage Destinations</h5>
                            <h1 className="mb-0">Destination List</h1>
                        </div>
                        <div className="table-responsive">
                            <table className="table table-bordered">
                                <thead>
                                    <tr>
                                        <th>Image</th>
                                        <th>Name</th>
                                        <th>Location</th>
                                        <th>Description</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {destinations.map(dest => (
                                        <tr key={dest.id}>
                                            <td>{dest.imageUrl && <img src={dest.imageUrl} alt="" style={{ width: 80, height: 50, objectFit: 'cover' }} />}</td>
                                            <td>{dest.destinationName}</td>
                                            <td>{dest.location}</td>
                                            <td>{dest.description}</td>
                                            <td>
                                                <button className="btn btn-primary btn-sm me-2" onClick={() => navigate(`/admin/destination/update/${dest.id}`)}>Update</button>
                                                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(dest.id)}>Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>}
        </>
    );
}

export default ManageDestination;