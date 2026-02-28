import React from 'react'
import AdminSidebar from '../../components/admin/AdminSidebar'
import { Outlet } from 'react-router-dom'
import Navbar from '../../components/dashbord/Navbar'

function Admin() {
  return (
    <div className='flex flex-col h-screen'>
      <Navbar/>
      <div className='flex flex-1 flex-col md:flex-row overflow-hidden '>
        <div className="h-full  w-full md:max-w-[150px]">
            <AdminSidebar/>
        </div>
        <div className='h-full w-full'>
            <Outlet/>
        </div>
        </div>  
    </div>
  )
}

export default Admin