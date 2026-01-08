import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Master from './Layout/User/Master'
import About from './User/About'
import Home from './User/Home'
import Services from './User/Services'
import Packages from './User/Package'
import Blog from './User/Blog'
import Destination from './User/Destination'
import Tour from './User/Tour'
import Booking from './User/Booking'
import Gallery from './User/Gallery'
import Guides from './User/Guides'
import Testimonial from './User/Testimonial'
import Page from './User/404 page'
import Contact from './User/Contact'
import Dashboard from './admin/Dashboard'
import AdminMaster from './Layout/Admin/adminMaster'
import AddDestination from './admin/Destination/Add_destination'
import ManageDestination from './admin/Destination/ManageDestination'
import AddPackage from './admin/package/Add_package'
import UpdateDestination from './admin/Destination/UpdateDestination'
import "react-toastify/dist/ReactToastify.css";
import ManagePackages from './admin/package/ManagePackages'
import UpdatePackage from './admin/package/UpdatePackage'
import Login from './Componets/Login'
import Register from './Componets/Register'
import AllPackages from './User/AllPackages'
import ManageBooking from './User/ManageBooking'
import AdminManageBooking from './admin/Bookings/ManageBooking'
import Enquiry from './admin/Enquiry'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Master />}>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/services' element={<Services />} />
            <Route path='/packages/:id' element={<Packages />} />
            <Route path='/allpackages' element={<AllPackages/>} />
            <Route path='/blog' element={<Blog />} />
            <Route path='/destination' element={<Destination />} />
            <Route path='/tour' element={<Tour />} />
            <Route path='/booking/:id' element={<Booking />} />
            <Route path='/managebooking' element={<ManageBooking />} />
            <Route path='/gallery' element={<Gallery />} />
            <Route path='/guides' element={<Guides />} />
            <Route path='/testimonial' element={<Testimonial />} />
            <Route path='404 page' element={<Page />} />
            <Route path='contact' element={<Contact />} />
            <Route path='login' element={<Login/>} />
            <Route path='register' element={<Register/>} />
          </Route>





          <Route path='/admin' element={<AdminMaster />}>
            <Route path='/admin' element={<Dashboard />} />
            <Route path='destination/add' element={<AddDestination />} />
            <Route path='destination' element={<ManageDestination />} />
            <Route path='destination/update/:id' element={<UpdateDestination />} />
            <Route path='managebooking' element={<AdminManageBooking />} />

            <Route path='package/add' element={<AddPackage />} />
            <Route path='package' element={<ManagePackages />} />
            <Route path='package/update/:id' element={<UpdatePackage />} />
            <Route path='userEnquiry' element={<Enquiry />} />

          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
