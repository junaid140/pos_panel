import React from "react";
import Navbar from "../components/dashbord/Navbar";
import Sidebar from "../components/dashbord/Sidebar";
import PaymentOrder from "../components/dashbord/PaymentOrder";
import SearchBox from "../components/dashbord/SearchBox";
import ProductCard from "../components/dashbord/ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { setSlectedSubCategory } from "../redux/CategorySlice";
import {
  FaAngleLeft,
  FaAngleRight,
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";

function Dashbored() {
  const { categories, selectedCategory, selectedSubCategory } = useSelector(
    (state) => state.category
  );

  const dispatch = useDispatch();
  const cateObj = categories.find((cat) => cat.name === selectedCategory);

  return (
    <div className="flex h-screen flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="flex flex-1 flex-col md:flex-row overflow-hidden">
        {/* Sidebar */}
        <div className="hidden scrollbar-hide md:flex h-full w-[80px]  lg:w-3/12 max-w-[150px] shrink-0">
          <Sidebar />
        </div>

        <div className="flex mx-auto scrollbar-hide md:hidden h-14 w-full  shrink-0">
          <Sidebar />
        </div>

        {/* Content + orders section */}
        <div className="flex flex-1 min-h-0">
          {/* Product area */}
          <div className="w-full  md:w-9/12 flex flex-col gap-y-2">
            {/* Search and filters (fixed at top) */}
            <div className="md:h-20 w-full flex flex-col md:flex-row my-2 md:my-0  justify-center shrink-0 ">
              <SearchBox />
              <div className="relative flex justify-center items-center w-11/12 mx-auto md:w-6/12">
                {/* Left Button */}
                <button
                  onClick={() => {
                    document.getElementById("subcat-scroll").scrollBy({
                      left: -100,
                      behavior: "smooth",
                    });
                  }}
                  className="absolute cursor-pointer left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow rounded-full p-2 hover:bg-gray-100"
                >
                  <FaAngleLeft />
                </button>

                {/* Scrollable Subcategories */}
                <div
                  id="subcat-scroll"
                  className="flex gap-x-4 py-3 overflow-x-auto scrollbar-hide scroll-smooth px-8"
                >
                  <button
                    onClick={() => dispatch(setSlectedSubCategory("All"))}
                    className={`border border-gray-200 py-2 px-4 rounded-4xl text-sm transition-colors
        ${
          selectedSubCategory === "All"
            ? "font-bold border-orange-500 text-orange-500 bg-orange-50"
            : "font-normal"
        }`}
                  >
                    All
                  </button>

                  {cateObj?.subCategories.map((sub, i) => (
                    <button
                      key={i}
                      onClick={() => dispatch(setSlectedSubCategory(sub))}
                      className={`border border-gray-200 py-2 px-4 rounded-4xl text-sm transition-colors
          hover:border-orange-500 hover:text-orange-500 hover:bg-orange-50
          ${
            selectedSubCategory === sub
              ? "font-bold border-orange-500 text-orange-500 bg-orange-50"
              : "font-normal"
          }`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>

                {/* Right Button */}
                <button
                  onClick={() => {
                    document.getElementById("subcat-scroll").scrollBy({
                      left: 100,
                      behavior: "smooth",
                    });
                  }}
                  className="absolute right-0 cursor-pointer top-1/2 -translate-y-1/2 z-10 bg-white shadow rounded-full p-2 hover:bg-gray-100"
                >
                  <FaAngleRight />
                </button>
              </div>
            </div>

            {/* Scrollable product list */}
            <div className="flex-1  overflow-y-auto scrollbar-hide p-1 bg-[#F8F9FD]">
              <ProductCard />
            </div>
          </div>

          {/* Right order/payment section (fixed) */}
          <div className="hidden md:flex md:w-4/12 lg:w-3/12 h-full shrink-0">
            <PaymentOrder />
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashbored;
