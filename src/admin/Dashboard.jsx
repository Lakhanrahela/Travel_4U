import { collection, getFirestore, getDocs } from "firebase/firestore";
import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";
import { FadeLoader } from "react-spinners";
import app from "../firebase";



export default function Dashboard(){
  const navigate = useNavigate();
  const db=getFirestore(app)
  const [detinationTotal, setdetinationTotal] = useState("")
  const [BookingsTotal, setBookingsTotal] = useState("")
  const [PackageTotal, setPackageTotal] = useState("")
  const [EnquiryTotal, setEnquiryTotal] = useState("")

  useEffect(() => {
    if (sessionStorage.getItem("email") != "admin@gmail.com") {
      navigate("/login");

    }

    const fetchDestination=async ()=>{
      const destinationData = await getDocs(collection(db,"destinations"))

      setdetinationTotal(destinationData.docs.length)
      
      
    }

    const fetchPackages=async ()=>{
      const PackageData = await getDocs(collection(db,"packages"))

      setPackageTotal(PackageData.docs.length);
      

    }
    const fetchBookings=async ()=>{
      const AllData = await getDocs(collection(db,"bookings"))

      setBookingsTotal(AllData.docs.length);
      

    }
    const fetchEnquiry=async ()=>{
      const AllData = await getDocs(collection(db,"contact"))

      setEnquiryTotal(AllData.docs.length);
      

    }
  fetchDestination()
    fetchPackages()
    fetchBookings()
    fetchEnquiry()
    
  })
  
    return(
        <>
               <>
  {/* Header Start */}
  <div className="container-fluid bg-breadcrumb">
    <div className="container text-center py-5" style={{ maxWidth: 900 }}>
      <h3 className="text-white display-3 mb-4">Admin Dashboard</h3>
      <ol className="breadcrumb justify-content-center mb-0">
        <li className="breadcrumb-item">
          <a href="index.html">Home</a>
        </li>
        <li className="breadcrumb-item">
          <a href="#">Pages</a>
        </li>
        <li className="breadcrumb-item active text-white">Dashboard</li>
      </ol>
    </div>
  </div>
  {/* Header End */}
          <div className="container-fluid bg-light service py-5">
            <div className="container py-5">
              <div className="mx-auto text-center mb-5" style={{ maxWidth: 900 }}>
                <h5 className="section-title px-3">DashBoard</h5>
                <h1 className="mb-0">Our Data</h1>
              </div>
              <div className="row g-4">
                <div className="col-lg-6">
                  <div className="row g-4">
                    <div className="col-12">
                      <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 pe-0">
                        <div className="service-content text-end">
                          <h5 className="mb-4">Total Destination {detinationTotal}</h5>
                          <p className="mb-0">
                            A destination is a place people travel to, often for relaxation, adventure, or exploration. It can be a landmark, resort, hotspot, or retreat that offers unique experiences and lasting memories.
                            
                          </p>
                        </div>
                        <div className="service-icon p-4">
                          <i className="fa fa-globe fa-4x text-primary" />
                        </div>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="service-content-inner d-flex align-items-center  bg-white border border-primary rounded p-4 pe-0">
                        <div className="service-content text-end">
                          <h5 className="mb-4">Total Bookings {BookingsTotal}</h5>
                          <p className="mb-0">
                            A booking secures your travel plans in advance, confirming transportation, accommodation, or activities. It ensures availability, saves time, and provides a smooth, organized experience for your chosen destination or service.
                          </p>
                        </div>
                        <div className="service-icon p-4">
                          {/* <i className="fa fa-hotel fa-4x text-primary" /> */}
                          <i class="far  fa-4x text-primary fa fa-address-book"></i>
                        </div>
                      </div>
                    </div>
                   
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="row g-4">
                    
                    <div className="col-12">
                      <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 ps-0">
                        <div className="service-icon p-4">
                          {/* <i className="fa fa-boxes-packing fa-4x text-primary" /> */}
                          {/* <i className="fa-solid fa-boxes-packing"></i> */}
                          <i className="fas fa fa-cube fa-4x text-primary"></i>
                        </div>
                        <div className="service-content">
                          <h5 className="mb-4">Total Packages {PackageTotal}</h5>
                          <p className="mb-0">
                            A destination package includes travel, accommodation, meals, sightseeing, activities, and transport—offering convenience, savings, and a planned itinerary for a stress-free and enjoyable travel experience.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 ps-0">
                        <div className="service-icon p-4">
                          {/* <i className="fa fa-cog fa-4x text-primary" /> */}
                          {/* <i class="far  fa-4x text-primary fa fa-address-book"></i> */}
                          <i className="fas fa-4x text-primary fa  fa-question"></i>
                        </div>
                        <div className="service-content">
                          <h5 className="mb-4">Total Enquiries {EnquiryTotal}</h5>
                          <p className="mb-0">
                            An enquiry is a request for information about travel, packages, bookings, or destinations. It helps customers get details, clarify doubts, and make informed decisions before planning their trip.

                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
              </div>
            </div>
          </div>
</>
        </>
    )
}