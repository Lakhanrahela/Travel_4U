import React, { useState, useEffect } from "react";
import app from "../../firebase";
import { getFirestore, doc, getDoc, updateDoc } from "firebase/firestore";
import { uploadToCloudinary } from "../../cloudinary";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { FadeLoader } from "react-spinners";

export default function UpdateDestination() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [destinationName, setDestinationName] = useState("");
    const [location, setLocation] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);
    const [imageUrl, setImageUrl] = useState("");
    const db = getFirestore(app);
        const [loading,setLoading]=useState(false)
    

    useEffect(() => {
        if (sessionStorage.getItem("email") != "admin@gmail.com") {
            navigate("/login");

          }
        const fetchDestination = async () => {
            setLoading(true)
            const docRef = doc(db, "destinations", id);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                const data = docSnap.data();
                setDestinationName(data.destinationName || "");
                setLocation(data.location || "");
                setDescription(data.description || "");
                setImageUrl(data.imageUrl || "");
            } else {
                toast.error("Destination not found");
                navigate(-1);
            }
            setLoading(false)
        };
        if (id) fetchDestination();
    }, [db, id, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true)
        let newImageUrl = imageUrl;
        if (image) {
            try {
                newImageUrl = await uploadToCloudinary(image);
            } catch (err) {
                toast.error("Image upload failed");
                return;
            }
        }
        try {
            await updateDoc(doc(db, "destinations", id), {
                destinationName,
                location,
                description,
                imageUrl: newImageUrl
            });
            toast.success("Destination updated!")
            setTimeout(()=>{
                navigate(-1);
            },2000)
           
        } catch (error) {
            toast.error("Error updating destination: " + error.message);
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
                            <h3 className="text-white display-3 mb-4">Update Destination</h3>
                            <ol className="breadcrumb justify-content-center mb-0">
                                <li className="breadcrumb-item">
                                    <a href="index.html">Home</a>
                                </li>
                                <li className="breadcrumb-item">
                                    <a href="#">Admin</a>
                                </li>
                                <li className="breadcrumb-item active text-white">Update Destination</li>
                            </ol>
                        </div>
                    </div>
                    {/* Header End */}
                    {/* Update Destination Start */}
                    <div className="container-fluid contact bg-light py-5">
                        <div className="container py-5">
                            <div className="mx-auto text-center mb-5" style={{ maxWidth: 900 }}>
                                <h5 className="section-title px-3">Update Destination</h5>
                                <h1 className="mb-0">Edit Destination Details</h1>
                            </div>
                            <div className="row g-5 align-items-center justify-content-center">
                                <div className="col-lg-8">
                                    <form onSubmit={handleSubmit}>
                                        <div className="row g-3">
                                            <div className="col-md-6">
                                                <div className="form-floating">
                                                    <input
                                                        type="text"
                                                        className="form-control border-0"
                                                        id="destinationName"
                                                        placeholder="Destination Name"
                                                        value={destinationName}
                                                        onChange={e => setDestinationName(e.target.value)}
                                                        required
                                                    />
                                                    <label htmlFor="destinationName">Destination Name</label>
                                                </div>
                                            </div>
                                            <div className="col-md-6">
                                                <div className="form-floating">
                                                    <input
                                                        type="text"
                                                        className="form-control border-0"
                                                        id="location"
                                                        placeholder="Location"
                                                        value={location}
                                                        onChange={e => setLocation(e.target.value)}
                                                        required
                                                    />
                                                    <label htmlFor="location">Location</label>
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
                                                        onChange={e => setDescription(e.target.value)}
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
                                                        onChange={e => setImage(e.target.files[0])}
                                                    />
                                                    <label htmlFor="image">Image (leave blank to keep current)</label>
                                                    {imageUrl && (
                                                        <div className="mt-2">
                                                            <img src={imageUrl} alt="Current" style={{ width: 100, height: 60, objectFit: 'cover' }} />
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <button className="btn btn-primary w-100 py-3" type="submit">
                                                    Update
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Update Destination End */}
                            </>}




           
        </>
    );
}
