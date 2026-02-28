import React from 'react'
import homeImg from '../assets/images/download.webp'
import Login from '../components/login/Login'

function Home() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Background image */}
      <img
        src={homeImg}
        className="absolute inset-0 w-full h-full object-cover"
        alt="background"
      />

      {/* Overlay box */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                      w-11/12  md:w-7/12 lg:w-5/12 xl:w-4/12 
                      bg-white shadow-2xl rounded-2xl p-6">
        <Login />
      </div>
    </div>
  )
}

export default Home
