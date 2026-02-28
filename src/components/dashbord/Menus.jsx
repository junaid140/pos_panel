import { AdminPanelSettings, Home, Logout } from "@mui/icons-material";
import React from "react";
import { FaBook, FaHome, FaShoppingBag, FaUser, FaUserShield } from "react-icons/fa";
import { Link } from "react-router-dom";

function Menus({isActive,handleLogout}) {
  const user = JSON.parse(localStorage.getItem('user'))
  return (
    <>
  {
user.role === 'admin' && (
  
      <Link
        className={`flex gap-x-2 md:w-fit md:h-fit md:self-center items-center   text-[#828487] text-lg sm:text-sm font-semibold ${
          (isActive === "/admin/dashboard" || isActive === '/admin/addProduct' || isActive === '/admin/addCategory' || isActive === '/admin/addSubCategory' || isActive === '/admin/addUser' || isActive ==='/admin') ? "text-orange-500 border-r-4 sm:border-none " : ""
        }   hover:text-orange-500 active:bg-gray-300 transition-all duration-300 delay-75 ease-in' to='/dashboard`}
        to="/admin/dashboard"
      >
        <AdminPanelSettings fontSize="small"/>
        <p className="">Admin</p>
      </Link>
)}
      <Link
        className={`flex gap-x-2 md:w-fit md:h-fit md:self-center  items-center   text-[#828487] text-lg sm:text-sm font-semibold ${
          isActive === "/dashboard" ? "text-orange-500 border-r-4 sm:border-none " : ""
        }   hover:text-orange-500 active:bg-gray-300 transition-all duration-300 delay-75 ease-in' to='/dashboard`}
        to="/dashboard"
      >
        <FaHome/>
        <p className="">Home</p>
      </Link>

      <Link
        className={`flex gap-x-2 md:w-fit md:h-fit md:self-center items-center text-[#828487] text-lg sm:text-sm font-semibold ${
          isActive === "/orders" ? "text-orange-500 border-r-4 sm:border-none " : ""
        }   hover:text-orange-500 active:bg-gray-300  transition-all duration-300 delay-75 ease-in `}
        to="/orders"
      >
        <FaShoppingBag />
        <p>Orders</p>
      </Link>
      <Link
        className={`flex gap-x-2 md:w-fit md:h-fit md:self-center items-center text-[#828487] text-lg sm:text-sm font-semibold  ${
          isActive === "/customers" ? "text-orange-500 border-r-4 sm:border-none " : ""
        }  hover:text-orange-500  active:bg-gray-300 transition-all  duration-300 delay-75 ease-in`}
        to="/customers"
      >
        <FaUser />
        <p>Customers</p>
      </Link>
      <Link
        className={`flex  gap-x-2 md:w-fit md:h-fit md:self-center items-center text-[#828487] text-lg sm:text-sm font-semibold ${
          isActive === "/ladger" ? "text-orange-500 border-r-4 sm:border-none " : ""
        }  hover:text-orange-500 active:bg-gray-300 transition-all  duration-300 delay-75 ease-in`}
        to="/ladger"
      >
        <FaBook />
        <p>Ladger</p>
      </Link>
      <button onClick={handleLogout} className="self-start absolute  bottom-28 md:relative md:bottom-0 font-bold w-fit px-5 py-2 md:hidden md:self-center rounded shadow-2xl bg-gray-50 text-orange-500 active:bg-orange-500 active:text-white transition-all duration-100 delay-75 ease-in">
        <Logout/>
        Logout
      </button>
    </>
  );
}

export default Menus;
