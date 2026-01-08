import React, { useEffect, useState } from "react";
import {
    getFirestore,
    collection,
    getDocs
} from "firebase/firestore";
import app from "../firebase";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { FadeLoader } from "react-spinners";

export default function Enquiry() {
    const [loading, setLoading] = useState(true);
    const [enquiries, setEnquiries] = useState([]);
    const db = getFirestore(app);
    const navigate = useNavigate();

    useEffect(() => {


        if (sessionStorage.getItem("email") != "admin@gmail.com") {
            navigate("/login");

          }

        const fetchData = async () => {
            setLoading(true);
            try {
                const q = collection(db, "contact"); // collection name is 'contact'
                const querySnapshot = await getDocs(q);
                const data = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setEnquiries(data);
            } catch (err) {
                toast.error("Failed to fetch enquiries: " + err.message);
            } 
                setLoading(false);
            
        };

        fetchData();
    }, []);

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
                            <h3 className="text-white display-3 mb-4">Enqueris</h3>
                            <ol className="breadcrumb justify-content-center mb-0">
                                <li className="breadcrumb-item">
                                    <a href="index.html">Home</a>
                                </li>
                                <li className="breadcrumb-item active text-white">All Enquirys</li>
                            </ol>
                        </div>
                    </div>
                    <div className="container py-5">
                        <h2 className="mb-4">All Enquiries</h2>
                        {loading ? (
                            <div>Loading...</div>
                        ) : enquiries.length === 0 ? (
                            <div>No enquiries found.</div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-bordered table-hover">
                                    <thead className="table-light">
                                        <tr>
                                            <th>Email</th>
                                            <th>Subject</th>
                                            <th>Message</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {enquiries.map((item) => (
                                            <tr key={item.id}>
                                                <td>{item.email}</td>
                                                <td>{item.subject}</td>
                                                <td>{item.message}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
               </>
                }


        
        </>
    );
}
