import React, { useEffect, useState } from "react";
import app from "../../firebase";
import { getFirestore, collection, addDoc, setDoc, doc } from "firebase/firestore";
import { uploadToCloudinary } from "../../cloudinary";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { FadeLoader } from "react-spinners";





function AddDestination() {

    const [destinationName, setDestinationName] = useState("");
    const [location, setLocation] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);
    const [Load, setLoad] = useState(false)

    const db = getFirestore(app);

    const navigate = useNavigate();

    useEffect(() => {

        if (sessionStorage.getItem("email") != "admin@gmail.com") {
            navigate("/login");
            return

        }



    }, [])

    const handleSubmit = async (e) => {
        setLoad(true)
        e.preventDefault();

        let imageUrl = "";
        if (image) {
            try {
                imageUrl = await uploadToCloudinary(image);
            } catch (err) {
                toast.error("Image upload failed");

                setLoad(false);
                return;
            }
        }

        const data = {
            destinationName: destinationName,
            location: location,
            description: description,
            imageUrl: imageUrl,
            createdAt: new Date()
        }
        console.log(data);
        const Uid = destinationName + location
        try {
            await setDoc(doc(db, "destinations", Uid), data);
            toast.success("Destination added!")
            setTimeout(() => {
                navigate("/admin/destination")

            }, 2000)


        } catch (error) {
            toast.error("Error adding destination: " + error.message);
        }

        // Here you can send destinationName, location, description to Firestore or your backend

        setDestinationName("");
        setLocation("");
        setDescription("");
        setImage(null);
        setLoad(false)

    };
    const hande = () => {
        toast.error("Image upload failed");

    };
    return (
        <>
            <ToastContainer position="top-right" autoClose={3000} />


            {Load ?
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
                    <FadeLoader color="#0d6efd" height={20} width={6} radius={2} margin={2} loading={Load} />
                </div> :
                <>
                    <div className="container-fluid bg-breadcrumb">
                        <div className="container text-center py-5" style={{ maxWidth: 900 }}>
                            <h3 className="text-white display-3 mb-4">Add Destination</h3>
                            <ol className="breadcrumb justify-content-center mb-0">
                                <li className="breadcrumb-item">
                                    <a href="index.html">Home</a>
                                </li>
                                <li className="breadcrumb-item">
                                    <a href="#">Admin</a>
                                </li>
                                <li className="breadcrumb-item active text-white">Add Destination</li>
                            </ol>
                        </div>
                    </div>
                    {/* Header End */}
                    {/* Add Destination Start */}
                    <div className="container-fluid contact bg-light py-5">
                        <div className="container py-5">
                            <div className="mx-auto text-center mb-5" style={{ maxWidth: 900 }}>
                                <h5 className="section-title px-3">Add Destination</h5>
                                <h1 className="mb-0">Enter Destination Details</h1>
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
                                                        onChange={(e) => setDestinationName(e.target.value)}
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
                                                        onChange={(e) => setLocation(e.target.value)}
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
                    {/* Add Destination End */}
                </>
            }




        </>
    );
}

export default AddDestination;