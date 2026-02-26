import { NavLink, Outlet } from "react-router-dom"

const Sidebar = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <aside className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white p-6 shadow-xl">
        <h2 className="text-2xl font-bold mb-10">ADMIN PANEL</h2>

        <nav className="space-y-3">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `block p-3 rounded-lg transition ${
                isActive
                  ? "bg-blue-600"
                  : "hover:bg-gray-700"
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/add"
            className={({ isActive }) =>
              `block p-3 rounded-lg transition ${
                isActive
                  ? "bg-blue-600"
                  : "hover:bg-gray-700"
              }`
            }
          >
            Products
          </NavLink>
           <NavLink
            to="/list"
            className={({ isActive }) =>
              `block p-3 rounded-lg transition ${
                isActive
                  ? "bg-blue-600"
                  : "hover:bg-gray-700"
              }`
            }
          >
            List Products
          </NavLink>
          <NavLink
            to="/statistics"
            className={({ isActive }) =>
              `block p-3 rounded-lg transition ${
                isActive
                  ? "bg-blue-600"
                  : "hover:bg-gray-700"
              }`
            }
          >
            Statistics
          </NavLink>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `block p-3 rounded-lg transition ${
                isActive
                  ? "bg-blue-600"
                  : "hover:bg-gray-700"
              }`
            }
          >
            Profile
          </NavLink>
        </nav>
      </aside>

      {/* MAIN */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  )
}

export default Sidebar