import React, { useState, useEffect } from "react";
import app from "../../firebase";
import { getFirestore, collection, addDoc, getDocs } from "firebase/firestore";
import { uploadToCloudinary } from "../../cloudinary";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { FadeLoader } from "react-spinners";



export default function AddPackage() {
    const [packageName, setPackageName] = useState("");
    const [price, setPrice] = useState("");
    const [duration, setDuration] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);
    const [destinationId, setDestinationId] = useState("");
    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(false);

    const db = getFirestore(app);

    const navigate = useNavigate();

    useEffect(() => {
        if (sessionStorage.getItem("email") != "admin@gmail.com") {
            navigate("/login");

        }
        const fetchDestinations = async () => {
            setLoading(true);

            const querySnapshot = await getDocs(collection(db, "destinations"));
            const dests = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setLoading(false);
            setDestinations(dests);
        };
        fetchDestinations();
    }, [db]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        let imageUrl = "";
        if (image) {
            try {
                imageUrl = await uploadToCloudinary(image);
            } catch (err) {
                toast.error("Image upload failed");
                return;
            }
        }
        const data = {
            packageName,
            price,
            duration,
            description,
            imageUrl,
            destinationId,
            createdAt: new Date()
        };
        try {
            await addDoc(collection(db, "packages"), data);
            toast.success("Package added!");
        } catch (error) {
            toast.error("Error adding package: " + error.message);
        }
        setLoading(false);
        setPackageName("");
        setPrice("");
        setDuration("");
        setDescription("");
        setImage(null);
        setDestinationId("");

        setTimeout(()=>{
            navigate("/admin/package")
        },2000)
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
                </div>
                :
                <>
                    <div className="container-fluid bg-breadcrumb">
                        <div className="container text-center py-5" style={{ maxWidth: 900 }}>
                            <h3 className="text-white display-3 mb-4">Add Package</h3>
                            <ol className="breadcrumb justify-content-center mb-0">
                                <li className="breadcrumb-item">
                                    <a href="index.html">Home</a>
                                </li>
                                <li className="breadcrumb-item">
                                    <a href="#">Admin</a>
                                </li>
                                <li className="breadcrumb-item active text-white">Add Package</li>
                            </ol>
                        </div>
                    </div>
                    {/* Header End */}
                    {/* Add Package Start */}
                    <div className="container-fluid contact bg-light py-5">
                        <div className="container py-5">
                            <div className="mx-auto text-center mb-5" style={{ maxWidth: 900 }}>
                                <h5 className="section-title px-3">Add Package</h5>
                                <h1 className="mb-0">Enter Package Details</h1>
                            </div>
                            <div className="row g-5 align-items-center justify-content-center">
                                <div className="col-lg-8">
                                    <form onSubmit={handleSubmit}>
                                        <div className="row g-3">
                                            <div className="col-12">
                                                <div className="form-floating">
                                                    <select
                                                        className="form-select border-0"
                                                        id="destination"
                                                        value={destinationId}
                                                        onChange={e => setDestinationId(e.target.value)}
                                                        required
                                                    >
                                                        <option value="">Select Destination</option>
                                                        {destinations.map(dest => (
                                                            <option key={dest.id} value={dest.id}>{dest.destinationName}</option>
                                                        ))}
                                                    </select>
                                                    <label htmlFor="destination">Destination</label>
                                                </div>
                                            </div>
                                            <div className="col-md-6">
                                                <div className="form-floating">
                                                    <input
                                                        type="text"
                                                        className="form-control border-0"
                                                        id="packageName"
                                                        placeholder="Package Name"
                                                        value={packageName}
                                                        onChange={(e) => setPackageName(e.target.value)}
                                                        required
                                                    />
                                                    <label htmlFor="packageName">Package Name</label>
                                                </div>
                                            </div>
                                            <div className="col-md-3">
                                                <div className="form-floating">
                                                    <input
                                                        type="number"
                                                        className="form-control border-0"
                                                        id="price"
                                                        placeholder="Price"
                                                        value={price}
                                                        onChange={(e) => setPrice(e.target.value)}
                                                        required
                                                    />
                                                    <label htmlFor="price">Price</label>
                                                </div>
                                            </div>
                                            <div className="col-md-3">
                                                <div className="form-floating">
                                                    <input
                                                        type="text"
                                                        className="form-control border-0"
                                                        id="duration"
                                                        placeholder="Duration"
                                                        value={duration}
                                                        onChange={(e) => setDuration(e.target.value)}
                                                        required
                                                    />
                                                    <label htmlFor="duration">Duration</label>
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="form-floating">
                                                    <textarea
                                                        className="form-control border-0"
                                                        placeholder="Description"
                                                        id="description"
                                                        style={{ height: 120 }}
                                                        value={description}
                                                        onChange={(e) => setDescription(e.target.value)}
                                                        required
                                                    />
                                                    <label htmlFor="description">Description</label>
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="form-floating">
                                                    <input
                                                        type="file"
                                                        className="form-control border-0"
                                                        id="image"
                                                        placeholder="Image"
                                                        onChange={(e) => setImage(e.target.files[0])}
                                                        required
                                                    />
                                                    <label htmlFor="image">Image</label>
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <button className="btn btn-primary w-100 py-3" type="submit">
                                                    Submit
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Add Package End */}
                </>
            }
           
        </>
    );
}