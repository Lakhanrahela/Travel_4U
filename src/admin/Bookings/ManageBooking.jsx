import React, { useEffect, useState } from "react";
import { getFirestore, collection, query, getDocs, doc, updateDoc } from "firebase/firestore";
import app from "../../firebase";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { FadeLoader } from "react-spinners";


export default function ManageBooking() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const db = getFirestore(app);
    const email = sessionStorage.getItem("email");
    const navigate = useNavigate();
    

    useEffect(() => {
        if (email !== "admin@gmail.com") {
            navigate("/login");
        }

        const fetchBookings = async () => {
            setLoading(true);
            try {
                const q = query(collection(db, "bookings"));
                const BookingDataAll = await getDocs(q);
                const data = BookingDataAll.docs.map(docSnap => ({
                    id: docSnap.id,
                    ...docSnap.data(),
                }));
                setBookings(data);
            } catch (err) {
                toast.error("Failed to fetch bookings: " + err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, [email, navigate, db]);

    const updateStatus = async (bookingId) => {
        setLoading(true)
       try{
           const Idbooking = bookings.filter((e) => {
               return e.id === bookingId && e;
           })
           console.log(Idbooking[0].status);
           

           const bookingRef = doc(db, "bookings", bookingId);
           let data = { status: !Idbooking[0].status }
           const UpState = await updateDoc(bookingRef, data).then(() => {
            toast.success("Updated successfull")
            console.log("Booking status updated successfully."); 
            setBookings(bookings.filter(e=>{
                if (e.id == bookingId) {
                    e.status=!e.status
                }
                return e
            }
            
        ))
        
    })
}
catch(err){
           toast.error("Updated Unsuccessfull")
        console.log("not error");
        
       }
       
        setLoading(false)
       
    };

    if (!email) {
        return <div className="container py-5">Please login to view your bookings.</div>;
    }

    return (
        <>
            <ToastContainer position="top-right" autoClose={3000} />


        {
            loading?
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

                        <div className="container py-5">
                            <h2 className="mb-4">Manage Bookings</h2>
                            {loading ? (
                                <div>Loading...</div>
                            ) : bookings.length === 0 ? (
                                <div>No bookings found.</div>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table table-bordered table-hover">
                                        <thead className="table-light">
                                            <tr>
                                                <th>Name</th>
                                                <th>Email</th>
                                                <th>Contact</th>
                                                <th>Destination</th>
                                                <th>Package</th>
                                                <th>Date</th>
                                                <th>Persons</th>
                                                <th>Category</th>
                                                <th>Special Request</th>
                                                <th>Status</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {bookings.map((b) => (
                                                <tr key={b.id}>
                                                    <td>{b.name}</td>
                                                    <td>{b.userEmail}</td>
                                                    <td>{b.contact}</td>
                                                    <td>{b.destinationName}</td>
                                                    <td>{b.packageName}</td>
                                                    <td>{b.date}</td>
                                                    <td>{b.persons}</td>
                                                    <td>{b.category}</td>
                                                    <td>{b.message}</td>
                                                    <td>
                                                        {b.status ? (
                                                            <span className="text-success">Approved</span>
                                                        ) : (
                                                                <span className="text-warning">Decline</span>
                                                        )}
                                                    </td>
                                                    <td>
                                                        {b.status ? (
                                                            <button
                                                                onClick={() => updateStatus(b.id)}
                                                                className="btn btn-danger btn-sm ms-2"
                                                            >
                                                                Decline
                                                            </button>
                                                        ) : (
                                                            <button
                                                                onClick={() => updateStatus(b.id)}
                                                                className="btn btn-success btn-sm"
                                                            >
                                                                Approve
                                                            </button>
                                                        )}
                                                    </td>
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
