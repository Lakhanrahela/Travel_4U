import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getFirestore, doc, getDoc, collection, addDoc } from "firebase/firestore";
import app from "../firebase";
import { toast, ToastContainer } from "react-toastify";
import { FadeLoader } from "react-spinners";


export default function Booking() {
  const { id } = useParams();
  const [pkg, setPkg] = useState(null);
  const [destinationName, setDestinationName] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [persons, setPersons] = useState("1");
  const [category, setCategory] = useState("Kids");
  const [message, setMessage] = useState("");
  const db = getFirestore(app);
  const [loading, setLoading] = useState(false);
  const [contact, setcontact] = useState()
  const nav=useNavigate()

  const [Price, setPrice] = useState(0);


  useEffect(() => {

    const uemail = sessionStorage.getItem("email");
    setEmail(uemail);
    console.log(uemail);
    console.log("id", id);




    fetchPackage();
    FetchUser();
  }, [db, id]);


  const FetchUser= async()=>{
    console.log(sessionStorage.getItem("uid"));
    
   const userdata= await getDoc(doc(db, "users", sessionStorage.getItem("uid")))
   console.log("fatch",userdata.data());
    setcontact(userdata.data().contact)
    
   
  }


  const fetchPackage = async () => {
    setLoading(true)
    if (!id) return;

    const pkgRef = doc(db, "packages", id);  

    const pkgSnap = await getDoc(pkgRef);
    // console.log("j", pkgSnap.data().price);
    setPrice(pkgSnap.data().price);
    // console.log("hlo");


    if (pkgSnap.exists()) {
      setPkg(pkgSnap.data());
      // Fetch destination name
      if (pkgSnap.data().destinationId) {
        const destRef = doc(db, "destinations", pkgSnap.data().destinationId);
        const destSnap = await getDoc(destRef);
        if (destSnap.exists()) {
          console.log("Destination", destSnap.data().destinationName);
          
          setDestinationName(destSnap.data().destinationName);
        }
      }
    }
    setLoading(false)
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)
    if (!name || !date || !persons || !category) {
      toast.error("Please fill all required fields.");
      return;
    }
    try {
      console.log({
        userEmail: email,
        name,
        date,
        persons,
        category,
        message,
        id,
        packageName: pkg?.packageName || "",
        destinationId: pkg?.destinationId || "",
        destinationName,
        createdAt: new Date()
      });

      await addDoc(collection(db, "bookings"), {
        userEmail: email,
        name,
        date,
        persons,
        category,
        contact: contact,
        message,
        price: Price,
        PackId:id,
        packageName: pkg?.packageName || "",
        destinationId: pkg?.destinationId || "",
        destinationName,
        status: false,
        createdAt: new Date()
      });
      toast.success("Booking successful!");
      setTimeout(()=>{
        nav("/managebooking")
      },2000)
      // Optionally clear form or redirect
    } catch (err) {
      toast.error("Booking failed. Please try again. " + err.message);
    }
    setLoading(false);
  };

  return (
    <>
      {/* Header Start */}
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
              <h3 className="text-white display-3 mb-4">Online Booking</h3>
              <ol className="breadcrumb justify-content-center mb-0">
                <li className="breadcrumb-item">
                  <a href="index.html">Home</a>
                </li>
                <li className="breadcrumb-item">
                  <a href="#">Pages</a>
                </li>
                <li className="breadcrumb-item active text-white">Online Booking</li>
              </ol>
            </div>
          </div>
          {/* Header End */}
          {/* Tour Booking Start */}
          <div className="container-fluid booking py-5">
            <div className="container py-5">
              <div className="row g-5 align-items-center">
                <div className="col-lg-6">
                  <h5 className="section-booking-title pe-3">Booking</h5>
                  <h1 className="text-white mb-4">Online Booking</h1>
                  <p className="text-white mb-4">
                    Start your journey with ease through our seamless booking process. At Travel4U, we make planning your trip simple and enjoyable. Just share your travel preferences, desired destinations, and any special requests — and our expert team will take care of the rest. Whether you're dreaming of a relaxing getaway, a thrilling adventure, or a cultural experience, we're here to craft the perfect travel plan for you. Let us handle the details so you can focus on making unforgettable memories.
                  </p>
                  <p className="text-white mb-4">
                    Every journey begins with a simple step — and at Travel4U, that step is effortless. We believe travel should be exciting, not overwhelming, which is why our booking process is designed to be smooth and personalized. Whether you're planning a solo escape, a romantic holiday, or a group adventure, we take the time to understand your needs and create a tailored experience just for you. Your dream destination is closer than you think — let’s make it happen together.
                  </p>
                  <a
                    href="#"
                    className="btn btn-light text-primary rounded-pill py-3 px-5 mt-2"
                  >
                    Read More
                  </a>
                </div>
                <div className="col-lg-6">
                  <h1 className="text-white mb-3">Book A Tour Deals</h1>
                  <p className="text-white mb-4">
                    Get <span className="text-warning">50% Off</span> On Your First
                    Adventure Trip With Travela. Get More Deal Offers Here.
                  </p>
                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <div className="form-floating">
                          <input
                            type="text"
                            className="form-control bg-white border-0"
                            id="name"
                            placeholder="Your Name"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            required
                          />
                          <label htmlFor="name">Your Name</label>
                        </div>
                      </div>
                      {/* <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="email"
                        className="form-control bg-white border-0"
                        id="email"
                        placeholder="Your Email"
                        value={email}
                        readOnly
                      />
                      <label htmlFor="email">Your Email</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="text"
                        className="form-control bg-white border-0"
                        id="destination"
                        placeholder="Destination"
                        value={destinationName}
                        readOnly
                      />
                      <label htmlFor="destination">Destination</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="text"
                        className="form-control bg-white border-0"
                        id="package"
                        placeholder="Package"
                        value={pkg?.packageName || ""}
                        readOnly
                      />
                      <label htmlFor="package">Package</label>
                    </div>
                  </div> */}
                      <div className="col-md-6">
                        <div
                          className="form-floating date"
                          id="date3"
                          data-target-input="nearest"
                        >
                          <input
                            type="datetime-local"
                            className="form-control bg-white border-0"
                            id="datetime"
                            placeholder="Date & Time"
                            value={date}
                            onChange={e => setDate(e.target.value)}
                            required
                            min={new Date().toISOString().slice(0, 16)} 
                          />
                          <label htmlFor="datetime">Date &amp; Time</label>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-floating">
                          <input
                            type="number"
                            className="form-control bg-white border-0"
                            
                            placeholder="Number of Persons"
                            value={persons}
                            onChange={e => setPersons(e.target.value)}
                            required
                          />


                          <label htmlFor="SelectPerson">Persons</label>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-floating">
                          <select
                            className="form-select bg-white border-0"
                            id="CategoriesSelect"
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                            required
                          >
                            <option value="Friends">Friends</option>
                            <option value="Group">Group</option>
                            <option value="Family">Family</option>
                            <option value="Senior Citizen">Senior Citizen</option>
                          </select>
                          <label htmlFor="CategoriesSelect">Categories</label>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="form-floating">
                          <textarea
                            className="form-control bg-white border-0"
                            placeholder="Special Request"
                            id="message"
                            style={{ height: 100 }}
                            value={message}
                            onChange={e => setMessage(e.target.value)}
                          />
                          <label htmlFor="message">Special Request</label>
                        </div>
                      </div>
                      <div className="col-12">
                        <button
                          className="btn btn-primary text-white w-100 py-3"
                          type="submit"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
          {/* Tour Booking End */}
        
        </>}
    
    </>
  );
}