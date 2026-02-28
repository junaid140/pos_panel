import { Book } from '@mui/icons-material'
import React from 'react'
import { FaAngleLeft, FaAngleRight, FaBox, FaCarBattery, FaHamburger, FaPen, FaThLarge } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { AllCategories } from '../../api/receptionEndPoints'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { hadleApiError } from '../../utils/ErrorHandler'
import { setCategories, setSlectedCategory } from '../../redux/CategorySlice'

function Sidebar() {
  
  const dispatch = useDispatch()
  const {categories,selectedCategory} = useSelector(state=> state.category)
  const getAllCategories = async()=>{
    try {
      const res = await AllCategories()
      console.log(res.data.data)
      dispatch(setCategories(res.data.data))
    } catch (error) {
      hadleApiError(error)      
    }
  }
  useEffect(()=>{
    getAllCategories()
  },[])
  return (
   <div className="shadow h-full w-full border-r-gray-200 flex  md:flex-col">
  {/* Scrollable categories container */}
  <div className="relative flex justify-center items-center w-full md:mt-16   md:max-h-[90%]">
    {/* Left Arrow (mobile only) */}
    {/* <button
      onClick={() => {
        document.getElementById("cat-scroll").scrollBy({ left: -150, behavior: "smooth" });
      }}
      className="absolute left-0 top-1/2 -translate-y-1/2 z-10 
                 bg-white shadow rounded-full p-2 
                 hover:bg-gray-100 sm:hidden"
    >
      <FaAngleLeft />
    </button> */}

    {/* Categories list */}
    <div
      id="cat-scroll"
      className="flex  flex-row md:flex-col gap-x-3 md:gap-y-5 
                 overflow-x-auto w-11/12 md:mb-12  md:h-full md:overflow-y-auto 
                 scrollbar-hide   md:px-0 text-[#444]"
    >
      {/* All Button */}
      <button
        onClick={() => dispatch(setSlectedCategory("All"))}
        className={`flex   items-center justify-center lg:justify-start cursor-pointer
                    px-3 md:px-2 md:py-2 mx-auto  w-fit lg:w-10/12  h-fit py-1 rounded border-none 
                    text-sm sm:text-base font-medium whitespace-nowrap
                    transition-all duration-300 ease-in-out
                    ${selectedCategory === "All"
                      ? "bg-orange-500 text-white shadow-md scale-105"
                      : "bg-white hover:bg-orange-50 hover:text-orange-500"
                    }`}
      >
        <FaThLarge className="mr-2 md:mr-0 lg:mr-2" />
        <p className='flex md:hidden lg:flex'>All</p>
      </button>

      {/* Category Buttons */}
      {categories.map((cat, i) => (
        <button
          key={i}
          onClick={() => dispatch(setSlectedCategory(cat.name))}
          className={`flex items-center  lg:justify-start justify-center  cursor-pointer
                      px-2  md:px-2 md:py-2 mx-auto  w-fit lg:w-10/12 h-fit py-1  rounded border-none
                      text-sm md:text-base font-medium whitespace-nowrap
                      transition-all duration-300 ease-in-out  
                      ${selectedCategory === cat.name
                        ? "bg-orange-500 text-white shadow-md scale-105"
                        : "bg-white hover:bg-orange-50 hover:text-orange-500"
                      }`}
        >{
          cat.categoryImage ?
          <img src={cat.categoryImage} className="mr-2 w-4 h-4 md:mr-0 lg:mr-2 " />
:
<FaCarBattery className="mr-2 md:mr-0 lg:mr-2 "/>
        }

          <p className='flex md:hidden lg:flex'>{cat.name}</p>
        </button>
      ))}
    </div>

    {/* Right Arrow (mobile only) */}
    {/* <button
      onClick={() => {
        document.getElementById("cat-scroll").scrollBy({ left: 150, behavior: "smooth" });
      }}
      className="absolute right-0 top-1/2 -translate-y-1/2 z-10 
                 bg-white shadow rounded-full p-2 
                 hover:bg-gray-100 sm:hidden"
    >
      <FaAngleRight />
    </button> */}
  </div>
</div>


  )
}

export default Sidebar