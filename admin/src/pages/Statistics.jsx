import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts"

const data = [
  { month: "Jan", revenue: 12000000, orders: 45 },
  { month: "Feb", revenue: 18000000, orders: 60 },
  { month: "Mar", revenue: 15000000, orders: 52 },
  { month: "Apr", revenue: 22000000, orders: 70 },
  { month: "May", revenue: 30000000, orders: 95 },
]

import React from 'react'

const Statistics = () => {
  return (
    <>
     <h1 className="text-3xl font-bold mb-8">
        Statistics Overview
      </h1>

      <div className="grid grid-cols-2 gap-8">

        {/* REVENUE CHART */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            Monthly Revenue
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* ORDERS CHART */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            Monthly Orders
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="orders"
                stroke="#16a34a"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>   
    </>
  )
}

export default Statistics