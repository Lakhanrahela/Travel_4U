import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth,db } from "../firebase";
import { toast, ToastContainer } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { FadeLoader } from "react-spinners";


export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();


    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            // Store only required info in sessionStorage
            console.log(userCredential.user)
            sessionStorage.setItem("email", userCredential.user.email);
            sessionStorage.setItem("uid", userCredential.user.uid);
            // sessionStorage.setItem("contact", userCredential.user.contact);
            sessionStorage.setItem("isLogin", true);
            
            setEmail("");
            setPassword("");
            toast.success("Logged in successfully!");
            setTimeout(() => {
                if(userCredential.user.email === "admin@gmail.com") {
                    navigate("/admin");
                } else {
                    navigate("/");
                }
                window.location.reload();
            }, 1000);
        } catch (error) {
            toast.error(error.message);
            console.log(error.message);
        }
        setLoading(false);
    };

    return (
        <>
            <ToastContainer position="top-right" autoClose={3000} />
            {loading ? (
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
            ) : (
                <>
                        <div className="container-fluid bg-breadcrumb">
                            <div className="container text-center py-5" style={{ maxWidth: 900 }}>
                                <h3 className="text-white display-3 mb-4">Login</h3>
                                <ol className="breadcrumb justify-content-center mb-0">
                                    <li className="breadcrumb-item">
                                        <Link to="/">Home</Link>
                                    </li>
                                    <li className="breadcrumb-item active text-white">Login</li>
                                </ol>
                            </div>
                        </div>
                <div className="container py-5">
                    <div className="row justify-content-center">
                        <div className="col-md-6">
                            <div className="card p-4 shadow">
                                <h2 className="mb-4 text-center">Login</h2>
                                <form onSubmit={handleLogin}>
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
                                    <div className="d-flex justify-content-center">
                                        <button type="submit" className="btn btn-primary w-50" disabled={loading}>
                                            Login
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
                </>
            )}
        </>
    );
}
