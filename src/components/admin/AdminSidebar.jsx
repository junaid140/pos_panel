import { Category, CategoryOutlined, Dashboard } from "@mui/icons-material";
import React from "react";
import { FaProductHunt, FaUser } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

function AdminSidebar() {
  const location = useLocation();
      const isActive = location.pathname
    
      console.log(isActive)
  return (
    <div className="shadow w-full h-16 md:h-full  bg-[#19191C]    border-r-gray-200 flex flex-row md:flex-col items-center   ">
      <div className="md:mt-16 w-11/12 mx-auto md:mx-0 gap-x-5  overflow-x-auto scrollbar-hide  flex  justify-start items-start  md:flex-col gap-y-5 text-[#828487]">
        
          <Link to='/admin/dashboard'
            className={`flex  justify-between  gap-x-2  py-4  rounded-2xl  text-lg gap-y-1  ${(isActive === '/admin/dashboard' || isActive === '/admin' ) ? 'text-orange-500':'text-white'} cursor-pointer items-center  capitalize hover:underline transition-colors duration-300 delay-75 ease-in 
                 font-bold  
                
            `}
          > 
            <Dashboard/>
            <p className="text-sm text-blue-50">Dashboard</p>
          </Link>
          <Link to='/admin/addUser'
            className={`flex  py-4 rounded-2xl  gap-x-2 text-lg gap-y-1 justify-center ${isActive === '/admin/addUser' ? 'text-orange-500':'text-white'} cursor-pointer items-center  capitalize hover:underline transition-colors duration-300 delay-75 ease-in 
                 font-bold 
                
            `}
          >
            <FaUser/>
            <p className="text-sm text-blue-50">Users</p>
          </Link>
          <Link to='/admin/addProduct'
            className={`flex  py-4  rounded-2xl gap-x-2  text-lg gap-y-1 justify-center ${isActive === '/admin/addProduct' ? 'text-orange-500':'text-white'} cursor-pointer items-center  capitalize hover:underline transition-colors duration-300 delay-75 ease-in 
                 font-bold 
                
            `}
          >
            <FaProductHunt/>
            <p className="text-sm text-blue-50">Products</p>
          </Link>
          <Link to='/admin/addCategory'
            className={`flex  py-4  rounded-2xl gap-x-2  text-lg gap-y-1 justify-center ${isActive === '/admin/addCategory' ? 'text-orange-500':'text-white'} cursor-pointer items-center  capitalize hover:underline transition-colors duration-300 delay-75 ease-in 
                 font-bold 
                
            `}
          >
            <Category/>
            <p className="text-sm text-blue-50">Category</p>
          </Link>
          <Link to='/admin/addSubCategory'
            className={`flex  py-4 rounded-2xl gap-x-2  text-lg gap-y-1 justify-center ${isActive === '/admin/addSubCategory' ? 'text-orange-500':'text-white'} cursor-pointer items-center  capitalize hover:underline transition-colors duration-300 delay-75 ease-in 
                 font-bold 
                
            `}
          >
            <CategoryOutlined/>
            <p className="text-sm text-blue-50">SubCategory</p>
          </Link>

      </div>
    </div>
  );
}

export default AdminSidebar;
