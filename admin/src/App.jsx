import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import {Routes, Route} from 'react-router-dom'
import AdminDashboard from './pages/AdminDashboard'
import Add from './pages/Add'
import List from './pages/List'
// eslint-disable-next-line no-unused-vars
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Login from './components/Login'
import Statistic from './pages/Statistics'

// eslint-disable-next-line react-refresh/only-export-components
export const backendUrl = import.meta.env.VITE_BACKEND_URL

const App = () => {

  const [token, setToken] = useState(localStorage.getItem('token')?localStorage.getItem('token'):'')

  useEffect(() =>{
    localStorage.setItem('token',token)
  }, [token])

  return (
    
    <div className="bg-gray-50 min-h-screen flex flex-col">
      <ToastContainer/>
      {token === ""
      ? <Login setToken={setToken} /> : <>
      {/* Navbar */}
      <Navbar setToken={setToken} />

      <hr />

      {/* Body */}
      <div className="flex flex-1">

        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 p-6">
          <Routes>
          
          <Route path='/' element={<AdminDashboard token={token} />} />
          <Route path='/add' element={<Add token={token} />} />
          <Route path='/list' element={<List token={token} />} />
          <Route path='/statistics' element={<Statistic token={token} />} />
        </Routes>
        </div>
        

      </div>
    </> 
    }
    </div>
  )
}

export default App
