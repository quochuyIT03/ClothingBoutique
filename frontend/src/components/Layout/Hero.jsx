import React from 'react'
import banner from "../../assets/banner.webp" 
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <section 
  className="relative w-full h-[400px] md:h-[600px] lg:h-[750px] bg-center bg-cover"
  style={{ backgroundImage: `url(${banner})` }}
    >
  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">

    <h1 className="text-4xl md:text-8xl font-bold tracking-tighter uppercase mb-4 text-yellow-400 drop-shadow-lg">
      NEW YEAR
    </h1>

    <h1 className="text-4xl md:text-8xl font-bold tracking-tighter uppercase text-yellow-400 drop-shadow-lg mt-2">
      has Arrived
    </h1>

    <p className="text-sm md:text-lg mt-4 mb-6 text-black drop-shadow-lg">
      Shopping now at QuocHuy Boutique
    </p>

    <Link 
      to="#" 
      className="bg-white text-gray-900 px-6 py-2 rounded-sm text-lg shadow-lg"
    >
      Shop Now
    </Link>

  </div>
</section>
  )
}

export default Hero