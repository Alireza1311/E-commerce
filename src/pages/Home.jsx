import React from 'react'
import Topbar from '../components/Topbar'

const Home = () => {
  return (
    <div className="flex flex-col">
      
      <div className="z-10 mb-19">
        <Topbar />
      </div>

      <div className="flex-1 w-full relative">
        <img
          src="images/bg_home.jpg"
          alt="Background"
          className="w-full h-[60vh] md:h-[70vh] lg:h-[110vh] object-cover"
        />

        <div className="absolute inset-0 bg-black opacity-50"></div>

        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-white dark:text-white text-4xl font-bold text-center">
            Shopping Store
          </h1>
        </div>
      </div>
    </div>
  )
}

export default Home
