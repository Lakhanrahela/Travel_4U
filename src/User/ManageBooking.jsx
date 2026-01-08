import React, { useEffect, useState } from "react";
import { getFirestore, collection, query, where, getDocs, deleteDoc, doc } from "firebase/firestore";
import app from "../firebase";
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
        if (!sessionStorage.getItem("email")) {
            navigate("/login");

        }
        const fetchBookings = async () => {
            setLoading(true);
            try {
                const q = query(collection(db, "bookings"), where("userEmail", "==", email));
                const querySnapshot = await getDocs(q);
                const data = querySnapshot.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() }));
                setBookings(data);
                console.log(data);
                
            } catch (err) {
                toast.error("Failed to fetch bookings: " + err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, [email]);

    const handleDelete = async (id) => {
        setLoading(true)
        try {
            console.log(id);
            const ID=id
            
            await deleteDoc(doc(db, "bookings", ID)).then(()=>{
                toast.success("Booking deleted.");
                setBookings(bookings.filter(b => b.id !== ID));
            })
            

        } catch (err) {
            toast.error("Failed to delete booking: " + err.message);
        }
        setLoading(false)
    };

    // const handleDelete= async (id)=>{
    //     try{
    //         console.log("id",id);
            
    //         await deleteDoc(doc(db,"bookings",id)).then(()=>{
    //             console.log("Deleted booking with ID:", id);
                
    //         })
    //     }
    //     catch(err){
    //         toast.error("Failed to delete booking: " + err.message);
    //     }
    // }

    if (!email) return <div className="container py-5">Please login to view your bookings.</div>;

 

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
                        <h2 className="mb-4">My Bookings</h2>
                        {loading ? (
                            <div>Loading...</div>
                        ) : bookings.length === 0 ? (
                            <div>No bookings found.</div>
                        ) : (
                            <div className="table-responsive">
                                        <table className="table  table-striped table-hover ">
                                    <thead className="">
                                        <tr>
                                            <th>Destination</th>
                                            <th>Package</th>
                                            <th>Date</th>
                                            <th>Persons</th>
                                            <th>Total Price</th>
                                            <th>Category</th>
                                            <th>Special Request</th>
                                            {/* <th>Action</th> */}
                                        </tr>
                                                
                                    </thead>
                                    <tbody>
                                        {bookings.map((b, index)=> (
                                            <tr key={index}>
                                                <td>{b.destinationName}</td>
                                                <td>{b.packageName}</td>
                                                <td>{b.date}</td>
                                                <td>{b.persons}</td>
                                                <td>{b.persons * b.price}</td>
                                                <td>{b.category}</td>
                                                <td>{b.message}</td>
                                                {/* <td>
                                                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(b.id)}>
                                                        Delete
                                                    </button>
                                                </td> */}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </>}


        </>
    );
}
