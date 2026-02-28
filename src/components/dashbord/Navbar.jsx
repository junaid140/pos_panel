import React, { use, useEffect, useState } from "react";
import logo from "../../assets/images/logo icon.webp";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Home, Logout, Menu } from "@mui/icons-material";
import {
  FaBook,
  FaCross,
  FaMoneyBill,
  FaShoppingBag,
  FaShoppingCart,
  FaTimes,
  FaUser,
} from "react-icons/fa";
import { userLogout } from "../../api/receptionEndPoints";
import { toast } from "react-toastify";
import { hadleApiError } from "../../utils/ErrorHandler";
import Menus from "./Menus";
import { useSelector } from "react-redux";
import ProductCard from "./ProductCard";
import PaymentOrder from "./PaymentOrder";
import Loader from "./Loader";

function Navbar() {
  const location = useLocation();
  const isActive = location.pathname;

  const today = new Date().toLocaleDateString();
  const [user, setUser] = useState(null);
  const [logoutPopUp, setLogoutPopUp] = useState(false);
  const [menulists, setMenulists] = useState(false);
  const [paymentMenu, setPaymentMenu] = useState(false);
  const [loading, setLoading] = useState(false);

  const { cartProducts } = useSelector((state) => state.cart);
  const navigate = useNavigate();
  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);
  const handleLogout = async () => {
    try {
      setLoading(true);
      const res = await userLogout();
      console.log(res);
      toast.success("Logout Successfully");
      navigate("/");
      localStorage.clear();
    } catch (error) {
      hadleApiError(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  }
  return (
    <nav className="flex sticky top-0 shadow z-30 bg-white justify-between border-b py-3  border-b-gray-200">
      <div className="flex items-center">
        <button
          onClick={() => setMenulists(true)}
          className="ml-4 flex md:hidden"
        >
          <Menu />
        </button>
        <Link
          to="/dashboard"
          className="flex  gap-x-2 items-center m-2 ml-5 cursor-pointer "
        >
          <img
            className="w-10 h-10 md:w-12 md:h-12 lg:w-16 lg:h-16 rounded-[50%] "
            src={logo}
            alt=""
          />
          <p className="font-bold text-xs  hidden lg:flex  md:text-sm lg:text-xl">
            Royal-Sanitary
          </p>
        </Link>
        {(menulists || paymentMenu) && (
          <div
            className="fixed inset-0 backdrop-blur-[10px] bg-opacity-50 z-30 md:hidden"
            onClick={() => setMenulists(false)}
          />
        )}

        {/* Sidebar */}
        <div
          className={`fixed top-0 left-0 h-screen w-9/12 sm:w-5/12  bg-white z-40 shadow-2xl 
    transform transition-transform duration-300 ease-in-out md:hidden
    ${menulists ? "translate-x-0" : "-translate-x-full"}
  `}
        >
          <div className="flex flex-col gap-y-5 mt-12 px-4">
            <Menus handleLogout={handleLogout} isActive={isActive} />
          </div>

          {/* Close Button */}
          <button
            className="absolute top-2 right-4 bg-amber-200 h-10 w-10 flex items-center justify-center text-xl rounded-full"
            onClick={() => setMenulists(false)}
          >
            <FaTimes />
          </button>
        </div>
      </div>
      <div className="flex gap-x-6 m-2 mr-5">
        <div className="hidden  md:flex  gap-x-3">
          <Menus isActive={isActive} />
        </div>

        <p className="text-[10px]  flex items-center justify-center w-fit h-fit p-3 rounded-full lg:text-sm text-[#19191C] bg-[#F8F9FD] font-medium text-center self-center ">
          {today}
        </p>

        <div className="flex justify-center items-center relative">
          <FaShoppingCart
            onClick={() => setPaymentMenu(true)}
            className="flex text-orange-500  self-center text-xl md:hidden"
          />
          <p className="absolute text-[10px] font-medium text-center text-white bg-black rounded-[50%] w-4 h-4  shadow-2xl top-1 left-4 flex justify-center items-center sm:hidden">
            {cartProducts.length}
          </p>

          <div
            className={`fixed top-0 right-0 h-screen w-9/12 sm:w-5/12 bg-white z-40 shadow-2xl 
    transform transition-transform duration-300 ease-in-out md:hidden
    ${paymentMenu ? "translate-x-0" : "translate-x-full"}
  `}
          >
            <div className="flex flex-col h-full  mt-2">
              <PaymentOrder setPaymentMenu={setPaymentMenu} />
            </div>

            {/* Close Button */}
            <button
              className="absolute top-2 right-4 bg-amber-200 h-10 w-10 flex items-center justify-center text-xl rounded-full"
              onClick={() => setPaymentMenu(false)}
            >
              <FaTimes />
            </button>
          </div>
        </div>
        <div
          className="flex justify-center gap-x-1 items-center "
          
        >
        <button onClick={handleLogout} className="text-[10px] hidden md:flex items-center justify-center w-fit h-fit px-3 py-1 rounded hover:bg-orange-500 hover:text-white transition-all duration-300 delay-75 ease-in lg:text-sm text-orange-500 cursor-pointer  font-bold text-center self-center shadow-2xl bg-gray-50">
          <Logout />
          Logout
        </button>
          <img
            onClick={() => setLogoutPopUp((p) => !p)}
            className="w-8 h-8 md:w-10 md:h-10 lg:w-14 lg:h-14 rounded-[50%] text-sm object-cover  "
            src={user?.profileImage}
            alt={user?.userName}
          />
         
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
