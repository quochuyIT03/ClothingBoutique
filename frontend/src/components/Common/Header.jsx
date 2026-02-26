import React from 'react'
import Topbar from '../Layout/Topbar'
import Navbar from './Navbar'
import ProductDetails from '../Products/ProductDetails'

const Header = () => {
  return (
    <header className="border-b border-gray-200 ">
        {/* Topbar */}
        <Topbar />
        {/* navbar */}
        <Navbar />
        {/* CartDrawer */}
        
    </header>
  )
}

export default Header