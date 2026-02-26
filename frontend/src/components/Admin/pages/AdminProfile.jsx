import { useState, useEffect } from "react"

const AdminProfile = () => {
  const [users, setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem("admin_users")) || [
      { id: 1, name: "Super Admin", role: "admin" },
      { id: 2, name: "Staff A", role: "staff" },
      { id: 3, name: "Customer 1", role: "customer" },
    ]
  })

  const [newUser, setNewUser] = useState({
    name: "",
    role: "staff"
  })

  useEffect(() => {
    localStorage.setItem("admin_users", JSON.stringify(users))
  }, [users])

  const handleAddUser = () => {
    if (!newUser.name) return

    setUsers([
      ...users,
      {
        id: Date.now(),
        ...newUser
      }
    ])

    setNewUser({ name: "", role: "staff" })
  }

  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id))
  }

  const roleColor = (role) => {
    if (role === "admin") return "bg-red-500"
    if (role === "staff") return "bg-blue-500"
    return "bg-gray-500"
  }

  return (
    <>
      <h1 className="text-3xl font-bold mb-8">
        Account Management
      </h1>

      {/* ADD USER */}
      <div className="bg-white p-6 rounded-2xl shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">
          Add New Account
        </h2>

        <div className="flex gap-4">
          <input
            placeholder="Name"
            className="border p-2 rounded w-1/3"
            value={newUser.name}
            onChange={(e) =>
              setNewUser({ ...newUser, name: e.target.value })
            }
          />

          <select
            className="border p-2 rounded"
            value={newUser.role}
            onChange={(e) =>
              setNewUser({ ...newUser, role: e.target.value })
            }
          >
            <option value="admin">Admin</option>
            <option value="staff">Staff</option>
            <option value="customer">Customer</option>
          </select>

          <button
            onClick={handleAddUser}
            className="bg-blue-600 text-white px-4 rounded"
          >
            Add
          </button>
        </div>
      </div>

      {/* USER TABLE */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="py-3 text-left">Name</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b hover:bg-gray-50">
                <td className="py-3">{u.name}</td>
                <td>
                  <span
                    className={`text-white px-3 py-1 rounded-full text-sm ${roleColor(
                      u.role
                    )}`}
                  >
                    {u.role}
                  </span>
                </td>
                <td>
                  <button
                    onClick={() => handleDelete(u.id)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default AdminProfile
