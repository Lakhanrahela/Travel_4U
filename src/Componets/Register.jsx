import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { getFirestore, collection, addDoc, setDoc, doc } from "firebase/firestore";
import { toast, ToastContainer } from "react-toastify";

import FadeLoader from "react-spinners/FadeLoader";
import { useNavigate } from "react-router-dom";
export default function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [contact, setContact] = useState("");
    const [address, setAddress] = useState("");
    const [loading, setLoading] = useState(false);
    const db = getFirestore();

    const nav=useNavigate()

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            // Add user details to Firestore 'users' collection

            console.log(userCredential.user.uid);

            await setDoc(doc(db, "users", userCredential.user.uid), {
                uid: userCredential.user.uid,
                name,
                email,
                contact,
                address,
                createdAt: new Date()
            });
            toast.success("Registration successful!");
            setName("");
            setEmail("");
            setPassword("");
            setContact("");
            setAddress("");
            setTimeout(() => {
                nav("/")
            }, 2000);
        } catch (error) {
            toast.error(error.message);
            console.log(error.message);
        }
        setLoading(false);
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
                            <h3 className="text-white display-3 mb-4">Register</h3>
                            <ol className="breadcrumb justify-content-center mb-0">
                                <li className="breadcrumb-item">
                                    <a href="index.html">Home</a>
                                </li>
                               
                                <li className="breadcrumb-item active text-white">Register</li>
                            </ol>
                        </div>
                    </div>
                    <div className="container py-5">
                        <div className="row justify-content-center">
                            <div className="col-md-6">
                                <div className="card p-4 shadow">
                                    <h2 className="mb-4 text-center">Register</h2>
                                    <form onSubmit={handleRegister}>
                                        <div className="mb-3">
                                            <label htmlFor="name" className="form-label">Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                id="name"
                                                value={name}
                                                onChange={e => setName(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="email" className="form-label">Email address</label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                id="email"
                                                value={email}
                                                onChange={e => setEmail(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="password" className="form-label">Password</label>
                                            <input
                                                type="password"
                                                className="form-control"
                                                id="password"
                                                value={password}
                                                onChange={e => setPassword(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="contact" className="form-label">Contact</label>
                                            <input
                                                type="tel"
                                                className="form-control"
                                                id="contact"
                                                value={contact}
                                                onChange={e => setContact(e.target.value)}
                                                required
                                                minLength={10}
                                                maxLength={10}
                                                pattern="\d{10}" 
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="address" className="form-label">Address</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                id="address"
                                                value={address}
                                                onChange={e => setAddress(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                                            {loading ? "Registering..." : "Register"}
                                        </button>
                                    </form>

                                </div>
                            </div>
                        </div>
                    </div>
                </>
            }
        </>
    );
}
