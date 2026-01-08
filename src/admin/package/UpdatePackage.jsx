import React, { useState, useEffect } from "react";
import app from "../../firebase";
import { getFirestore, doc, getDoc, updateDoc, collection, getDocs } from "firebase/firestore";
import { uploadToCloudinary } from "../../cloudinary";
import { toast,ToastContainer } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import { FadeLoader } from "react-spinners";


export default function UpdatePackage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [packageName, setPackageName] = useState("");
    const [price, setPrice] = useState("");
    const [duration, setDuration] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);
    const [imageUrl, setImageUrl] = useState("");
    const [destinationId, setDestinationId] = useState("");
    const [destinations, setDestinations] = useState([]);
    const db = getFirestore(app);
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        // Fetch destinations
        const fetchDestinations = async () => {
            const querySnapshot = await getDocs(collection(db, "destinations"));
            const dests = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setDestinations(dests);
        };
        fetchDestinations();
    }, [db]);

    useEffect(() => {
        if (sessionStorage.getItem("email") != "admin@gmail.com") {
            navigate("/login");

          }
        // Fetch package data
        const fetchPackage = async () => {
            setLoading(true)
            const docRef = doc(db, "packages", id);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                const data = docSnap.data();
                setPackageName(data.packageName);
                setPrice(data.price);
                setDuration(data.duration);
                setDescription(data.description);
                setImageUrl(data.imageUrl);
                setDestinationId(data.destinationId);
            } else {
                toast.error("Package not found");
                navigate(-1);
            }
            setLoading(false)
        };
      
        if (id) fetchPackage();
    }, [db, id, navigate]);  //data update krn layi

    const handleSubmit = async (e) => {

        setLoading(true)
        e.preventDefault();
        let newImageUrl = imageUrl;
        if (image) {
            try {
                newImageUrl = await uploadToCloudinary(image);
                // setImageUrl(newImageUrl); 
            } catch (err) {
                toast.error("Image upload failed");
                return;
            }
        }
        try {
            await updateDoc(doc(db, "packages", id), {
                packageName,
                price,
                duration,
                description,
                imageUrl: newImageUrl,
                destinationId
            });
            toast.success("Package updated!");
            setTimeout(()=>{

                navigate(-1);
            },2000)
        } catch (error) {
            toast.error("Error updating package: " , error.message);
        }
        setLoading(false)
        setDescription("")
        setPackageName("")
        setPrice("")
        setDescription("")
        setDuration("")
        setImage("")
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
                            <h3 className="text-white display-3 mb-4">Update Package</h3>
                            <ol className="breadcrumb justify-content-center mb-0">
                                <li className="breadcrumb-item">
                                    <a href="index.html">Home</a>
                                </li>
                                <li className="breadcrumb-item">
                                    <a href="#">Admin</a>
                                </li>
                                <li className="breadcrumb-item active text-white">Update Package</li>
                            </ol>
                        </div>
                    </div>
                    {/* Header End */}
                    {/* Update Package Start */}
                    <div className="container-fluid contact bg-light py-5">
                        <div className="container py-5">
                            <div className="mx-auto text-center mb-5" style={{ maxWidth: 900 }}>
                                <h5 className="section-title px-3">Update Package</h5>
                                <h1 className="mb-0">Edit Package Details</h1>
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
                    {/* Update Package End */}
                </>
                }



        
        </>
    );
}
