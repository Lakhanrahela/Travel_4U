
import {Outlet} from 'react-router-dom'
import AdminHeader from './adminHeader'
import AdminFooter from './adminFooter'



export default function AdminMaster(){
    return(
        <>
       <AdminHeader/>
        <Outlet/>
       <AdminFooter/>
        </>
    )
}