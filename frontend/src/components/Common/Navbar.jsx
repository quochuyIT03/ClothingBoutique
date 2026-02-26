import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { HiOutlineUser, HiOutlineShoppingBag, HiBars3BottomRight } from "react-icons/hi2"
import { IoMdClose } from 'react-icons/io'
import SearchBar from './SearchBar'
import CartDrawer from '../Layout/CartDrawer'

const Navbar = () => {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [navDrawerOpen, setNavDrawerOpen] = useState(false);

    const toggleCartDrawer = () => {
        setDrawerOpen(!drawerOpen)
    }

    const toggleNavDrawer = () => {
        setNavDrawerOpen(!navDrawerOpen)
    }

    // ✅ Danh sách category
    const categories = [
        { name: "Men", path: "men" },
        { name: "Women", path: "women" },
        { name: "Kid", path: "kid" },
        { name: "Unisex", path: "unisex" },
    ]

    return (
        <>
            <nav className="container mx-auto flex justify-between items-center py-4 px-6">
                
                {/* Left - Logo */}
                <div>
                    <Link to="/" className="text-2xl font-medium">
                        QuocHuy
                    </Link>
                </div>

                {/* Center - Desktop Navigation */}
                <div className="hidden md:flex space-x-6">
                    {categories.map((cat) => (
                        <Link
                            key={cat.path}
                            to={`/category/${cat.path}`}
                            className="text-gray-700 hover:text-black text-sm font-medium uppercase"
                        >
                            {cat.name}
                        </Link>
                    ))}
                </div>

                {/* Right - Icons */}
                <div className="flex items-center space-x-4">

                    <Link to="/profile" className="hover:text-black">
                        <HiOutlineUser className="h-6 w-6 text-gray-700" />
                    </Link>

                    <button onClick={toggleCartDrawer} className="relative hover:text-black">
                        <HiOutlineShoppingBag className="h-6 w-6 text-gray-700" />
                        <span className="absolute -top-1 -right-2 bg-red-600 text-white text-xs rounded-full px-2 py-0.5">
                            3
                        </span>
                    </button>

                    {/* Search */}
                    <div className="overflow-hidden">
                        <SearchBar />
                    </div>

                    {/* Mobile menu button */}
                    <button onClick={toggleNavDrawer} className="md:hidden">
                        <HiBars3BottomRight className="h-6 w-6 text-gray-700" />
                    </button>
                </div>
            </nav>

            {/* Cart Drawer */}
            <CartDrawer 
                drawerOpen={drawerOpen} 
                toggleCartDrawer={toggleCartDrawer} 
            />

            {/* Mobile Navigation Drawer */}
            <div
                className={`fixed top-0 left-0 w-3/4 sm:w-1/2 md:w-1/3 h-full bg-white shadow-lg
                transform transition-transform duration-300 z-50 md:hidden
                ${navDrawerOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
                <div className="flex justify-end p-4">
                    <button onClick={toggleNavDrawer}>
                        <IoMdClose className="h-6 w-6 text-gray-600" />
                    </button>
                </div>

                <div className="p-4">
                    <h2 className="text-xl font-semibold mb-4 uppercase">
                        Menu
                    </h2>

                    <nav className="uppercase space-y-4">
                        {categories.map((cat) => (
                            <Link
                                key={cat.path}
                                to={`/category/${cat.path}`}
                                onClick={toggleNavDrawer}
                                className="block text-gray-600 hover:text-black"
                            >
                                {cat.name}
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>
        </>
    )
}

export default Navbar
