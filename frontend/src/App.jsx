import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import UserLayout from './components/Layout/UserLayout'
import Home from './pages/Home'
import Payment from './pages/Payment'
import Cart from './pages/Cart'
import AdminLayout from './components/Admin/Layout/AdminLayout'
import AdminDashboard from './components/Admin/pages/AdminDashboard'
import AdminProducts from './components/Admin/pages/AdminProduct'
import AdminStatistics from './components/Admin/pages/AdminStatistics'
import AdminProfile from './components/Admin/pages/AdminProfile'
import Category from './pages/Category'
import Login from './pages/Login'
import RegisterPage from './pages/RegisterPage'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'



const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<UserLayout/>}>
        <Route index element={<Home/>}/>
        <Route path="payment" element={<Payment />} />
        <Route path="cart" element={<Cart />} />
        <Route path="/category/:type" element={<Category/>} />
        <Route path="/login" element={<Login />} />
        <Route path="register" element={<RegisterPage  />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        {/* User layout */}
      </Route>
      <Route>
        {/* Admin layout */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="statistics" element={<AdminStatistics />} />
          <Route path="profile" element={<AdminProfile />} />
        </Route>
      </Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App