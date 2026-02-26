import { useState } from "react"

const ResetPassword = () => {
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    if (password !== confirm) {
      alert("Passwords do not match")
      return
    }

    console.log("Password reset successful")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">
          Reset Password
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            placeholder="New Password"
            className="w-full border p-3 rounded-lg"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full border p-3 rounded-lg"
            onChange={(e) => setConfirm(e.target.value)}
            required
          />

          <button className="w-full bg-black text-white py-3 rounded-lg">
            Reset Password
          </button>
        </form>
      </div>
    </div>
  )
}

export default ResetPassword
