import axios from "axios"
import {  useEffect, useState } from "react"
import { backendUrl } from "../App"

const AdminDashboard = () => {
  const [products, setProducts] = useState([])
  useEffect(() => {
    const fetchProducts = async () => {
      const res = await axios.get(`${backendUrl}/api/product/list`)
      if(res.data.success){
        setProducts(res.data.products)
      }
    }
    fetchProducts()
  }, [])
  // Fake data
  const totalOrders = 356
  const pendingOrders = 24
  const revenueToday = 4500000
  const revenueMonth = 128000000
  const completedOrders = 310

  const completionRate = Math.round(
    (completedOrders / totalOrders) * 100
  )

  return (
    <>
      <h1 className="text-3xl font-bold mb-8">
        Dashboard Overview
      </h1>

      {/* ===== TOP STATS ===== */}
      <div className="grid grid-cols-4 gap-6 mb-8">

        <StatCard title="Total Products" value={products.length} color="blue" />
        <StatCard title="Total Users" value={products.length} color="purple" /> 
        <StatCard title="Total Orders" value={totalOrders} color="orange" />
        <StatCard title="Pending Orders" value={pendingOrders} color="red" />

      </div>

      {/* ===== REVENUE CARDS ===== */}
      <div className="grid grid-cols-2 gap-8 mb-8">

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-gray-500">Revenue Today</h2>
          <p className="text-3xl font-bold mt-2 text-green-600">
            {revenueToday.toLocaleString()}₫
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-gray-500">Revenue This Month</h2>
          <p className="text-3xl font-bold mt-2 text-green-600">
            {revenueMonth.toLocaleString()}₫
          </p>
        </div>

      </div>

      {/* ===== ORDER COMPLETION ===== */}
      <div className="bg-white p-6 rounded-2xl shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">
          Order Completion Rate
        </h2>

        <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
          <div
            className="bg-green-500 h-4"
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>

        <p className="mt-3 text-gray-600">
          {completionRate}% orders completed
        </p>
      </div>

      {/* ===== TOP PRODUCTS + ACTIVITY ===== */}
      <div className="grid grid-cols-2 gap-8">

        {/* TOP Products */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            Top Products
          </h2>

          {products.slice(0, 5).map((p, index) => (
            <div
              key={index}
              className="flex justify-between border-b py-2"
            >
              <span>{p.name}</span>
              <span className="text-blue-600 font-semibold">
                {p.price.toLocaleString() || 0} đ
              </span>
            </div>
          ))}

          {products.length === 0 && (
            <p className="text-gray-500">No products yet</p>
          )}
        </div>

        {/* RECENT ACTIVITY */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            Recent Activity
          </h2>

          <ActivityItem text="New order placed" time="2 mins ago" />
          <ActivityItem text="New user registered" time="10 mins ago" />
          <ActivityItem text="Product updated" time="1 hour ago" />
          <ActivityItem text="Payment received" time="3 hours ago" />

        </div>

      </div>
    </>
  )
}

const StatCard = ({ title, value, color }) => {
  const colorMap = {
    blue: "bg-blue-100 text-blue-600",
    purple: "bg-purple-100 text-purple-600",
    orange: "bg-orange-100 text-orange-600",
    red: "bg-red-100 text-red-600"
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
      <p className="text-gray-500">{title}</p>
      <h2 className={`text-3xl font-bold mt-2 ${colorMap[color]}`}>
        {value}
      </h2>
    </div>
  )
}

const ActivityItem = ({ text, time }) => (
  <div className="flex justify-between border-b py-2">
    <span>{text}</span>
    <span className="text-gray-500 text-sm">{time}</span>
  </div>
)

export default AdminDashboard
